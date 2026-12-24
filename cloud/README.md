# Zotero Syllabus publish Worker

Static syllabus hosting on **Cloudflare R2** behind a gatekeeper Worker. Users sign in with **Zotero OAuth**; the plugin never receives R2 credentials.

## Architecture (short)

- Private R2 bucket:
  - Syllabi: `users/{zoteroUserId}/syllabi/{libraryId}/{collectionKey}/`
  - Collection pages: `users/{zoteroUserId}/syllabi/{libraryId}/{collectionKey}/` (`index.html`, `share.json`, `viewer.js`, `viewer.css`, bibliography, og-image, `itemKeys.json`)
  - Shared items: `users/{zoteroUserId}/items/{libraryId}/{itemKey}/` (`files/`, optional cover `index.html`, `refs.json`)
- Worker enforces JWT identity, path prefix, and per-user storage quota (KV)
- Public reads:
  - Syllabus: `GET /u/{userId}/{libraryId}/{collectionKey}/`
  - Item: `GET /u/{userId}/{libraryId}/item/{itemKey}/`
- Syllabus HTML links to absolute `/u/…/item/…/files/{attachmentKey}.pdf` (shared store)
- Item cover pages use relative `files/…`; `refs.json` / `itemKeys.json` are not public

## Manual platform setup

### 1. Cloudflare account

1. Create or sign in to a Cloudflare account (prefer a dedicated account for blast-radius isolation).
2. Enable **Workers**, **R2**, and **Workers KV**.
3. For admin view analytics, enable **Analytics Engine** at [Workers → Analytics Engine](https://dash.cloudflare.com/?to=/:account/workers/analytics-engine) (otherwise `wrangler deploy` fails with code **10089** once the `ANALYTICS` binding is in `wrangler.toml`).
4. Under **Billing**, set a **spending alert** (and a hard spend limit if available).

### 2. R2 bucket

```bash
cd cloud
pnpm install
npx wrangler r2 bucket create zotero-syllabus-publish
```

Keep the bucket **private**. The Worker serves public GETs.

### 3. KV namespace

```bash
npx wrangler kv namespace create SYLLABUS_USAGE
```

Copy the namespace **id** into [`wrangler.toml`](wrangler.toml) under `[[kv_namespaces]]`.

### 4. Configure `wrangler.toml`

1. Set `bucket_name` / KV `id`.
2. Set `[vars].PUBLIC_BASE_URL` to your workers.dev URL after first deploy (or a custom domain later), e.g. `https://read.zotero-syllabus.workers.dev` (`{worker-name}.{account-subdomain}.workers.dev`).
3. Adjust `USER_QUOTA_BYTES`, `MAX_OBJECT_BYTES`, `MAX_FILES_PER_PUBLISH` as needed.

### 5. Secrets

```bash
npx wrangler secret put JWT_SECRET
npx wrangler secret put ZOTERO_OAUTH_CLIENT_KEY
npx wrangler secret put ZOTERO_OAUTH_CLIENT_SECRET
# Optional: ops dashboard at /admin?key=…
npx wrangler secret put ADMIN_DASHBOARD_SECRET
# Optional: page views / file / citation downloads on the admin dashboard (Analytics Engine SQL)
npx wrangler secret put CF_ACCOUNT_ID
npx wrangler secret put CF_ANALYTICS_API_TOKEN
```

Generate a long random `JWT_SECRET`. OAuth client values come from the next step.

For admin traffic charts, enable Analytics Engine and set `CF_ACCOUNT_ID` / `CF_ANALYTICS_API_TOKEN` so `/admin` can query it:

0. **Enable Analytics Engine** (required once per account) — [Workers → Analytics Engine](https://dash.cloudflare.com/?to=/:account/workers/analytics-engine). Without this, `wrangler deploy` fails with code **10089** (`You need to enable Analytics Engine`).
1. **`CF_ACCOUNT_ID`** — Cloudflare account id (32-character hex). In the dashboard: [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) → **Account details** → copy **Account ID**. Docs: [Find account and zone IDs](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
2. **`CF_ANALYTICS_API_TOKEN`** — API token with **Account** → **Account Analytics** → **Read**. Create one from [API Tokens](https://dash.cloudflare.com/profile/api-tokens) (**Create Token** → **Custom token**), or use this [pre-filled Account Analytics Read token](https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22account_analytics%22%2C%22type%22%3A%22read%22%7D%5D&accountId=%2A&zoneId=all&name=Syllabus%20views%20SQL). Docs: [Create API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/).

The Worker writes hits to the `syllabus_views` Analytics Engine dataset (binding in `wrangler.toml`); without the SQL secrets the admin page still loads storage tables and shows views as unavailable.

### 6. Zotero OAuth app

1. Register an app at [zotero.org/oauth/apps](https://www.zotero.org/oauth/apps).
2. Callback URL: `https://read.zotero-syllabus.workers.dev/auth/zotero/callback` (match your Worker URL).
3. Put Client Key / Client Secret into the Worker secrets above.
4. Never put these secrets in the plugin XPI or git.

### 7. Deploy

```bash
npx wrangler deploy
```

Confirm `GET /health` returns `{"ok":true}`.

**If Publish says OAuth is not set up:** the Worker is up but secrets are missing. From `cloud/`:

```bash
npx wrangler secret put JWT_SECRET
npx wrangler secret put ZOTERO_OAUTH_CLIENT_KEY
npx wrangler secret put ZOTERO_OAUTH_CLIENT_SECRET
```

Then redeploy is not required for secrets (they apply immediately), and try Publish again.

### 8. Point the plugin at the Worker

In [`addon/prefs.js`](../addon/prefs.js) (or via Zotero prefs), set:

```text
extensions.zotero.syllabus.publishApiBaseUrl = https://read.zotero-syllabus.workers.dev
```

Match the Worker origin exactly (no trailing slash).

### 9. Smoke test

1. Syllabus view → printer menu → **Publish online…** → confirm → approve Zotero OAuth in the browser if prompted → wait for upload → public URL opens / is copied.
2. Open the URL in a private window; click a title that had a PDF.
3. On the publish banner, **Unpublish** → confirm → public URL returns 404 and the banner clears.
4. Sign in as a second Zotero user (clear plugin publish JWT prefs or use another profile) and confirm you cannot overwrite the first user’s `/u/{otherId}/…` objects via the API.
5. Fill the quota (or temporarily lower `USER_QUOTA_BYTES`) and confirm over-quota returns an error.

### 10. Ongoing ops

- Rotate `JWT_SECRET` / OAuth secrets if leaked (users must re-auth on next Publish).
- Watch R2 Class A operations and storage; tune per-user quota.
- Users can revoke the OAuth app under zotero.org settings; clearing `publishJwt` / related prefs in Zotero also drops the local session.
- **Admin dashboard** (optional): set `ADMIN_DASHBOARD_SECRET`, then open `https://<PUBLIC_BASE_URL>/admin?key=<secret>`. Lists a **Users** breakdown (used from KV `usage:{userId}`, same as `/v1/me`; effective quota from `USER_QUOTA_BYTES` or KV `quota:{userId}` override; orphan bytes), per-user **Orphan storage** (item prefixes with no cover page, not in any live syllabus `itemKeys.json`/`share.json`, and `refs.page` unset — delete via `DELETE /admin/orphan`), plus published collections and Share via URL item pages with **User** (Zotero user id), **Type** (Syllabus / Reading list / Curriculum / Item), **Title** (linked to the public page), **Metadata** (collection: course code · institution; item: item type — from `index.html` R2 customMetadata including `shareKind`), and **Annotations** (checkbox / —), storage size (syllabus rows include referenced item-prefix attachments), attachment file counts, and (when `CF_ACCOUNT_ID` + `CF_ANALYTICS_API_TOKEN` are set) last-30-day page views, file downloads, and citation exports (RIS/BIB/RDF) from Analytics Engine. Per-user sections can **Set quota** / **Reset to default**. Header **Docs site analytics** opens Cloudflare Web Analytics for the GitHub Pages docs site. Publishes from a **development** plugin build store `dev=y` on `index.html` customMetadata; the list has a **Dev** column and amber title links; chart bar heights / 30-day header totals omit them, but chart tooltips still list them with a **Dev** badge (row counts still show). The daily views chart hover lists `{userId} · Type: title`. Row checkboxes (plus per-table select-all) drive **bulk delete**; single-row **Delete** remains. Deleting a collection wipes that prefix’s R2 objects; deleting an item unpublishes the item page (same as plugin Unpublish shared URL). Wrong/missing admin key returns 404. Prefer a long random secret — query keys can appear in access logs / browser history. Older publishes show empty metadata until re-synced.
- OAuth poll handoff stores the short-lived JWT under `_oauth/ready/{state}.json` in R2 (strongly consistent). Do not move that back to KV alone — edge caching made the plugin stick on “Waiting for Zotero sign-in” after the browser already finished.

## API (Worker)

| Method   | Path                                                     | Auth         | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------- | -------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET      | `/admin?key=`                                            | Admin secret | Ops HTML: Users summary (used / quota / %), User, Type (Syllabus / Reading list / Curriculum / Item), **Dev** (when `dev=y`), title (linked to public page), Metadata, Annotations (checkbox / —), counts, storage, files, page views / file / citation downloads (30d; chart/totals omit Dev) when Analytics secrets set; chart hover includes user id; **Docs site analytics** link; per-user Set/Reset quota; row checkboxes + bulk Delete / per-row Delete (404 if secret unset/wrong) |
| DELETE   | `/admin/syllabus?key=&userId=&libraryId=&collectionKey=` | Admin secret | Wipe one published syllabus (all R2 keys under the prefix); reconciles that user’s usage KV (404 if secret unset/wrong)                                                                                                                                                                                                                                                                                                                                                                    |
| DELETE   | `/admin/item?key=&userId=&libraryId=&itemKey=`           | Admin secret | Unpublish one shared item page (same as plugin Unpublish shared URL); reconciles usage KV (404 if secret unset/wrong)                                                                                                                                                                                                                                                                                                                                                                      |
| DELETE   | `/admin/orphan?key=&userId=&libraryId=&itemKey=`         | Admin secret | Wipe orphan item prefix after re-checking: no `index.html`, `refs.page` unset, not in any live syllabus `itemKeys.json`/`share.json`; 409 otherwise; reconciles usage KV (404 if secret unset/wrong)                                                                                                                                                                                                                                                                                       |
| PUT      | `/admin/quota?key=&userId=`                              | Admin secret | Set per-user quota override (`quota:{userId}` KV); JSON `{ "quotaBytes": number }` (404 if secret unset/wrong)                                                                                                                                                                                                                                                                                                                                                                             |
| DELETE   | `/admin/quota?key=&userId=`                              | Admin secret | Clear per-user quota override (back to `USER_QUOTA_BYTES`) (404 if secret unset/wrong)                                                                                                                                                                                                                                                                                                                                                                                                     |
| POST     | `/auth/zotero/start`                                     | —            | Start OAuth; returns `{ authorizeUrl, state }`                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| GET      | `/auth/zotero/callback`                                  | —            | OAuth redirect target                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| GET      | `/auth/zotero/poll?state=`                               | —            | Plugin polls for JWT                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| GET      | `/v1/me`                                                 | Bearer JWT   | Usage / effective quota (`quota:{userId}` override or `USER_QUOTA_BYTES`)                                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET/HEAD | `/v1/objects`                                            | Bearer JWT   | Single-object metadata                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| GET      | `/v1/syllabus/objects`                                   | Bearer JWT   | Fast list under a syllabus (`X-Syllabus-Collection-Key`); includes `itemKeys` when `itemKeys.json` present                                                                                                                                                                                                                                                                                                                                                                                 |
| GET      | `/v1/item/objects`                                       | Bearer JWT   | Fast list under an item (`X-Syllabus-Item-Key`)                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| PUT      | `/v1/objects`                                            | Bearer JWT   | Upload one object (`X-Object-Path`, optional fingerprint; collection **or** item key header). Collection prefix also allows `itemKeys.json`, `share.json`, `viewer.js`, `viewer.css`.                                                                                                                                                                                                                                                                                                      |
| DELETE   | `/v1/objects`                                            | Bearer JWT   | Delete one object (legacy syllabus `files/` cleanup)                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| POST     | `/v1/item-refs`                                          | Bearer JWT   | `{ libraryId, itemKey, addSyllabus?, removeSyllabus?, setPage? }` — updates `refs.json`; GC’s item prefix when empty                                                                                                                                                                                                                                                                                                                                                                       |
| DELETE   | `/v1/syllabus?libraryId=&collectionKey=`                 | Bearer JWT   | Wipe syllabus prefix; GC shared items with no page and no remaining syllabus refs                                                                                                                                                                                                                                                                                                                                                                                                          |
| DELETE   | `/v1/item?libraryId=&itemKey=`                           | Bearer JWT   | Remove item cover page; delete files only if no syllabus refs remain                                                                                                                                                                                                                                                                                                                                                                                                                       |
| GET      | `/u/{userId}/{libraryId}/{collectionKey}/…`              | —            | Public syllabus HTML / (legacy) files                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| GET      | `/u/{userId}/{libraryId}/item/{itemKey}/…`               | —            | Public item cover page / shared files                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| GET      | `/health`                                                | —            | Liveness                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

Identity uses Zotero OAuth with `identity=1` (userID without creating a long-lived Zotero library API key for the app).
