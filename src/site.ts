import { getCollection } from 'astro:content'

export const siteName = 'Mildlysupreme'
export const author = 'Tim de Vries'
export const siteDescription =
  'Tim de Vries is a serial entrepreneur, investor and fast failer. Futurist and contrarian from Heerenveen, building companies with AI and people.'

// Published posts, newest first. Drafts only show up in `pnpm dev`.
export async function getPosts() {
  const posts = await getCollection(
    'thoughts',
    ({ data }) => import.meta.env.DEV || !data.draft
  )

  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

// Nice things categories, alphabetical.
export async function getCategories() {
  const categories = await getCollection('niceThings')

  return categories.sort((a, b) => a.data.title.localeCompare(b.data.title))
}

// 2026-10-18 -> 2026.10.18
export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10).replaceAll('-', '.')
}
