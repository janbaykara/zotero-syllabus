---
title: For developers
description: Contribute to Zotero Syllabus — architecture docs and local setup.
---

Contributions are welcome via pull request on [GitHub](https://github.com/janbaykara/zotero-syllabus).

## Architecture

End-user behaviour is documented on this site. Storage formats, item merges, class folders, reading-list translators, and release commands live in the repo:

- [`doc/TECHNICAL.md`](https://github.com/janbaykara/zotero-syllabus/blob/main/doc/TECHNICAL.md)

## Workspace packages

Shared chrome libraries live under [`packages/`](https://github.com/janbaykara/zotero-syllabus/tree/main/packages). Overview: **[Reference → Workspace packages](/zotero-syllabus/developers/packages/)**. Repo index: [`packages/README.md`](https://github.com/janbaykara/zotero-syllabus/blob/main/packages/README.md).

## Public JS API

Other plugins call `Zotero.Syllabus.api`. See **[Reference → API](/zotero-syllabus/api/variables/syllabusapi/)** for the intro, example, and full method reference (generated from [`src/api.ts`](https://github.com/janbaykara/zotero-syllabus/blob/main/src/api.ts) via [starlight-typedoc](https://starlight-typedoc.vercel.app/)).

```js
await Zotero.Syllabus.api.whenReady();

const collection = ZoteroPane.getSelectedCollection();
if (collection && Zotero.Syllabus.api.syllabus.has(collection)) {
  Zotero.Syllabus.api.view.openSyllabus(collection.id);
}
```



## Local development

1. Clone the repository.
2. `pnpm install`
3. Copy `.env.example` to `.env` and set your Zotero path.
4. `pnpm start`

Requires Zotero 7+ (8–11 recommended), Node.js LTS, Git, and pnpm. The plugin is built with [zotero-plugin-template](https://github.com/windingwind/zotero-plugin-template) / scaffold.

## This documentation site

Sources live in [`website/`](https://github.com/janbaykara/zotero-syllabus/tree/main/website) (Astro Starlight). From the repo root:

```bash
pnpm docs:dev    # local preview
pnpm docs:build  # static build for GitHub Pages
```

After changing docs, open a PR; GitHub Actions deploys from `main`.