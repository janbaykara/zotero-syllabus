# Agent notes

## Localization (required)

Do not add hardcoded user-visible text in TS, TSX, XHTML, or progress windows.

1. Add a kebab-case key to `addon/locale/en-US/addon.ftl` (or `preferences.ftl` / `mainWindow.ftl` for those bundles). Do not start ids with `syllabus-` (the build already prefixes them).
2. Copy the same key into **every** folder under `addon/locale/` (`de`, `pt-BR`, `es-ES`, `fr-FR`, `zh-CN`, …). German is `de`, not `de-DE`. Arabic is `ar`.
3. Look it up with `getString("the-key")` or `getString("the-key", { args: { name } })` from `src/utils/locale.ts`. Safe in Preact JSX.
4. Call `getString` at render/use time, never at module scope (`initLocale` runs at startup).
5. Do not rename stored identifiers: note title prefix `"Syllabus"` / `"Syllabus document"` (readable H1 `Syllabus document - {collection name}`), `"Personal Reading Order"` / `"Personal reading order"` (readable H1 `Personal reading order - {collection name}`), collection `"Reading Schedule"`, top-level folder `"Pinned"`, playground `"Syllabus Tour"`, plugin JSON heading, Extra field `Zotero Syllabus URL`, tags `zotero-syllabus`, `zotero-syllabus-personal-reading-order`, `pinned`, `zotero-syllabus-pinned-intention`, `zotero-syllabus-pinned-collection`, `zotero-syllabus-gallery:{collectionKey}`.
6. Keep the product name `Zotero Syllabus` untranslated.

Details: [doc/TECHNICAL.md](doc/TECHNICAL.md#localization) and `.cursor/rules/localization.mdc`.

## Documentation sync (required)

Any change that affects user-facing behaviour, architecture, storage, prefs, APIs, or install/setup must update **all three** in the same change:

1. **Website** — [`website/src/content/docs/`](website/src/content/docs/) (Diátaxis how-tos / tutorials / concepts / reference; landing [`index.mdx`](website/src/content/docs/index.mdx) if the feature set changes). Sidebar: [`website/astro.config.mjs`](website/astro.config.mjs).
2. **README.md** — install overview, surface list, docs-site link, API pointers. Do not re-expand the full manual into the README.
3. **doc/TECHNICAL.md** — architecture, storage, contributor commands. Link to the website for end-user steps.

Skip only pure refactors, typo/lint-only edits, or internal CI/test churn with no behaviour or contract change. Details: `.cursor/rules/docs-sync.mdc`.

## Docs site (GitHub Pages)

User-facing docs live in [`website/`](website/) (Astro Starlight). From the repo root: `pnpm docs:dev` / `pnpm docs:build`. Deployed by [`.github/workflows/docs.yml`](.github/workflows/docs.yml) to https://janbaykara.github.io/zotero-syllabus/. Do not put end-user docs only in the README — update `website/src/content/docs/` instead. First-time Pages setup: repo Settings → Pages → Source = GitHub Actions.

**API reference:** [`starlight-typedoc`](https://starlight-typedoc.vercel.app/) in [`website/astro.config.mjs`](website/astro.config.mjs) generates docs from [`src/api.ts`](src/api.ts) into `website/src/content/docs/api/` (gitignored). Sidebar: one **Reference → API** entry pointing at the `syllabusApi` page (intro + example from that symbol’s JSDoc; interface pages stay linkable but off-nav). Prefer list-format JSDoc on public methods; use thin `interface extends …` wrappers for Zod-inferred shapes so returns link by name instead of inlining.

## Lint / package manager

Use **pnpm** only (`pnpm-lock.yaml`). CI runs `pnpm run lint:check` with a fresh install from that lockfile. After pulling dep changes, run `pnpm install` before linting. Prefer `pnpm lint:fix` locally, then confirm with `pnpm lint:check` (what CI runs). `@typescript-eslint/no-unused-vars` is on for `.ts`/`.tsx`: delete dead code, or prefix an intentionally unused arg/var with `_`. Do not introduce `package-lock.json`. The `website/` package has its own lockfile and is ignored by root Prettier/ESLint.

Tests: `pnpm test` runs the Mocha suites inside Zotero (`test/`, `packages/*/test`). `pnpm test:unit` runs plain-Node Vitest tests in `packages/*/test-unit` — put pure package logic tests there (fast, no Zotero, run in CI).

## Shared UI / Zotero state (Jotai)

Cross-root and cross-view live state uses Jotai’s **default store** (no `<Provider>` on Preact roots). External mirrors (selection, prefs, syllabus notes) go through `atomFromExternal` / `atomFamilyFromExternal` from `@janbaykara/zotero-jotai-state` (`atomFamily` from `jotai-family`, not `jotai/utils`). Domain hooks live under `src/modules/react-zotero-sync/`. Plugin-owned UI (e.g. syllabus assignment selection) uses plain atoms — write with `useSetAtom` / `getDefaultStore().set`, never `useState` + a sync effect.

Reusable chrome libraries live under [`packages/`](packages/README.md) (pnpm workspace; `workspace:*`). Only Preact needs host wiring via `src/utils/configurePackages.ts`; other packages use `Zotero` or call-site options.

**Prefer a Jotai atom for Zotero entity state.** When UI depends on a concrete fact about an item, collection, class, pin, etc. (e.g. “is this class done?”), expose it as an `atomFamilyFromExternal` (or plain atom) + hook that returns that value — not `void someGeneration` plus an imperative `getX()` read. Generation counters are fine as the underlying bus that atoms subscribe to; call sites should consume the entity atom. Example: [`useClassReadingDone`](src/modules/react-zotero-sync/personalReadingOrder.ts).

**Optimistic entity writes (flipside of entity atoms).** For user gestures that update Zotero-backed plugin state (checkboxes, DnD reorder, …), patch the in-memory cache and notify listeners **synchronously**, then persist the note in the background. Syllabus document: [`patchCollectionDocumentOptimistic`](src/modules/syllabusNote.ts). Personal Reading Order: [`patchPersonalReadingOrderOptimistic`](src/modules/personalReadingOrder.ts) (used by `setItemReadingDone` / `setAssignmentReadingDone` / `setClassReadingDone`). Do not await a note write before the UI can read the new value from the entity atom. Details: [doc/TECHNICAL.md](doc/TECHNICAL.md#shared-data-layer-jotai).

## Zotero Dev MCP

Prefer the Zotero Dev MCP (`user-@introfini/mcp-server-zotero-dev`) for live verification: plugin reload, prefs, DB, logs, UI/DOM/screenshots, and scaffold serve/build. Do not guess Zotero runtime behavior when a ping/reload/screenshot/log check would settle it. Details: `.cursor/rules/zotero-mcp.mdc`.

### Accessing the debugging environment

1. **Discover and ping:** call `GetDynamicTools` on `user-@introfini/mcp-server-zotero-dev`, then call `zotero_ping`. A healthy response confirms the Zotero version, dev profile path, and RDP port `6100`.
2. **Build and reload:** after code changes, build (`pnpm run build` or `zotero_scaffold_build`) and call `zotero_plugin_reload` (or `zotero_plugin_install` if the temporary plugin isn't loaded yet).
3. **Inspect live:** use `zotero_screenshot`, `zotero_read_logs`, `zotero_read_errors`, `zotero_get_dom_tree`, `zotero_inspect_element`, and `zotero_execute_js` (prefer dedicated tools before raw JS).
4. **Dev profile isolation:** the dev environment uses the test profile configured in `.env` (`ZOTERO_PLUGIN_PROFILE_PATH`, e.g. `.../Zotero/Profiles/zg7z3kg0.testprofile`). Leave the user's main Zotero instance (`qrbt58wt.default`) alone.

### Troubleshooting `ECONNREFUSED 127.0.0.1:6100`

1. **Check whether dev Zotero is running and listening:**
   ```sh
   pgrep -fl "testprofile"
   lsof -nP -iTCP:6100 -sTCP:LISTEN
   ```
   A running Zotero without `6100` is usually either the user's main profile or a dev profile where the MCP Bridge add-on is disabled.
2. **Check whether `mcp-rdp@zotero.org` is disabled in the dev profile:** inspect `<dev-profile>/extensions.json`. If `mcp-rdp@zotero.org` has `"appDisabled": true` (common on Zotero 11 because the bridge declares `strict_max_version: "10.0.*"`), write `<dev-profile>/user.js` with:
   ```js
   user_pref("extensions.strictCompatibility", false);
   user_pref("extensions.checkCompatibility.11.0", false);
   ```
   (match the installed Zotero `CFBundleShortVersionString` if newer than `11.0`), then relaunch the dev profile.
3. **Launch dev Zotero detached on macOS:** do **not** rely on `nohup ... &` from a shell tool call (the child process may be terminated when the tool call exits). Launch it via macOS `open` so it persists across tool calls:
   ```sh
   open -n -a /Applications/Zotero.app --args -profile "<dev-profile-path>" -no-remote
   ```
   Wait until `lsof -nP -iTCP:6100 -sTCP:LISTEN` shows `zotero`, then re-run `zotero_ping`.

## Releases

Use the `pnpm release` shorthand; do not bump, commit, tag, or push by hand.

```sh
pnpm release patch --yes   # or: minor | major | X.Y.Z
```

Locally this runs `lint:check`, then `zotero-plugin release`, which bumps `package.json`, commits `chore(publish): release vX.Y.Z`, tags `vX.Y.Z`, and pushes `main` + the tag. The tag triggers [`.github/workflows/release.yml`](.github/workflows/release.yml), which builds, runs `pnpm run release` again in CI to publish the `.xpi` / `update.json` to GitHub Releases, then generates release notes. Pick `patch` unless the user asks otherwise.

Before running it:

1. Be on `main` and run `pnpm run build` (which runs `build:css`, `lint:check`, `zotero-plugin build`, `tsc --noEmit`, and `tsc -p test --noEmit` — the same build CI runs).
2. If formatting/lint fails, run `pnpm lint:fix` and re-run `pnpm run build` to confirm it passes.
3. Commit any pending work (including formatting or rebuilt CSS) so the working tree is clean, then run `pnpm release`.
