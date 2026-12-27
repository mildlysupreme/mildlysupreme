# Mildlysupreme

Source of [mildlysupreme.com](https://www.mildlysupreme.com), the personal site of Tim de Vries. A static [Astro](https://astro.build) site: plain Markdown and one stylesheet. It's black by default, with a button in the top bar for a light version. The only JavaScript sent to visitors is that button, the full-screen menu on phones, the reveals on scroll, the ticker's speed and the clock on the homepage. Pushing to `main` deploys to production on Vercel.

## Writing a post

Add a Markdown file to `src/content/thoughts/`. The file name becomes the URL, so `my-post.md` is published at `/thoughts/my-post`.

```md
---
title: My post
date: 2026-10-18
description: One or two sentences for search results and link previews.
---

Text goes here. The title is shown above it automatically.
```

- **Images:** put them in `src/content/thoughts/images/` and link them as `![Alt text](./images/my-image.png)`. They're resized and compressed at build time.
- **Drafts:** add `draft: true` to keep a post off the live site. It still shows when running locally.

New posts appear on `/thoughts` (newest first), in `/sitemap.xml` and in the RSS feed at `/rss.xml` automatically.

## Work

The cases are in `src/data/work.ts`, each with a page at `/work/<slug>`. Put its images in `src/assets/cases/<slug>/` as `.jpg` and list them under `shots`.

## Offline for now: manifesto and nice things

Both are still here, but Astro skips pages whose name starts with an underscore. To bring one back, rename `src/pages/_manifesto.astro` or `src/pages/_nice-things/` without the underscore, add it to `nav` in `src/layouts/Base.astro` and to `src/pages/sitemap.xml.ts`, and remove its redirect from `vercel.json`.

## Adding nice things

Each category is a file in `src/content/nice-things/`, such as `watches.md`. Add items to its list:

```md
---
title: Watches
items:
  - name: Grand Seiko SBGA211
    description: The Snowflake dial.
    images:
      - src: ./images/sbga211.jpg
        alt: Grand Seiko SBGA211 on a wrist
    credit: Photographer name
    source:
      name: Grand Seiko
      url: https://www.grand-seiko.com
  - name: Another watch
---
```

Only `name` is required. Images go in `src/content/nice-things/images/` and are resized at build time; only use images you have the rights to. The source link and photo credit appear in small italics under the item. Categories are sorted alphabetically on `/nice-things` and show their item count. To add a category, add a file; to remove one, delete it.

## Editing pages

- **Homepage:** `src/pages/index.astro`. The cases, products, clients and contact email it shows live in `src/data/work.ts`. The logos in the ticker are in `src/assets/clients/`.
- **Manifesto:** `src/pages/_manifesto.astro`, offline for now.
- **Look and feel:** `src/styles/global.css`. Every colour is a `light-dark()` pair at the top. `src/components/Row.astro` is the section grid, label left and content right. The top bar and link-preview tags are in `src/layouts/Base.astro`.
- **Motion:** all of it sits at the end of `src/styles/global.css`. Add `data-reveal` to anything that should rise in when it scrolls into view; `src/scripts/site.ts` sets the timing. `src/components/Words.astro` splits a line so its words can move one by one. Visitors who ask for less motion see none of it.
- **Share image:** `public/og.png`, 1200 x 630.

## Running locally

```bash
npx pnpm@9 install
npx pnpm@9 dev
```
