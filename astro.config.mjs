import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://www.mildlysupreme.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
})
