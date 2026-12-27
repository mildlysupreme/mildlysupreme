# Mildlysupreme

Source of [mildlysupreme.com](https://www.mildlysupreme.com), the personal site of Tim de Vries. A static [Astro](https://astro.build) site: plain Markdown and one stylesheet. It follows the visitor's light or dark theme, with a button to switch. The only JavaScript sent to visitors is that button, the reveals on scroll and the clock on the homepage. Pushing to `main` deploys to production on Vercel.

## Writing a post

Add a Markdown file to `src/content/thoughts/`. The file name becomes the URL, so `my-post.md` is published at `/thoughts/my-post`.

```md
---
title: My post
date: 2026-10-18
description: One or two sentences for search results and link previews.
art: hypeling
---

Text goes here. The title is shown above it automatically.
```

- **Art:** the coloured panel on the post's card: `elitice`, `hypeling` or `mxxrs`. Leave it out for a grey panel with the blue dot. To add one, put a logo in `src/assets/logos/`, then name it in `src/components/Art.astro`, `src/content.config.ts` and the `.art` colours in `src/styles/global.css`.
- **Images:** put them in `src/content/thoughts/images/` and link them as `![Alt text](./images/my-image.png)`. They're resized and compressed at build time.
- **Drafts:** add `draft: true` to keep a post off the live site. It still shows when running locally.

New posts appear on `/thoughts` (newest first), in `/sitemap.xml` and in the RSS feed at `/rss.xml` automatically.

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

- **Homepage:** `src/pages/index.astro`. The cases, products, clients and contact email it shows live in `src/data/work.ts`, with case images in `src/assets/cases/`. The ticker shows only clients with a logo in `src/assets/clients/`; the others are named under Worked with.
- **Manifesto:** `src/pages/manifesto.astro`.
- **Look and feel:** `src/styles/global.css`. Every colour is a `light-dark()` pair at the top. The top bar and link-preview tags are in `src/layouts/Base.astro`.
- **Motion:** add `data-reveal` to anything that should fade in when it scrolls into view. The timing is in `src/scripts/site.ts`. Visitors who ask for less motion see none of it.
- **Share image:** `public/og.png`, 1200 x 630.

## Running locally

```bash
npx pnpm@9 install
npx pnpm@9 dev
```
