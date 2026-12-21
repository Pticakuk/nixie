import tailwindcss from '@tailwindcss/vite'

/** No @types/node here (no extra deps), so `process` is reached through globalThis */
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {}
/** GitHub Pages serves the site from /nixie/ (NUXT_APP_BASE_URL); files from public/ need that prefix too */
const base = env.NUXT_APP_BASE_URL || '/'

/**
 * Every lesson as a route for `nuxt generate` (GitHub Pages has no server).
 * The crawler cannot find them: the map of a level is drawn in the browser, so lesson links are not in the HTML.
 */
async function lessonRoutes(): Promise<string[]> {
  const space = env.NUXT_CONTENTFUL_SPACE_ID
  const token = env.NUXT_CONTENTFUL_ACCESS_TOKEN
  if (!space || !token) return []
  const res = await fetch(`https://graphql.contentful.com/content/v1/spaces/${space}/environments/${env.NUXT_CONTENTFUL_ENVIRONMENT || 'master'}`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: '{ taskCollection(limit: 500) { items { slug tackType { slug } } } }' }),
  })
  const json = await res.json() as { data?: { taskCollection: { items: ({ slug: string | null, tackType: { slug: string | null } | null } | null)[] } } }
  return (json.data?.taskCollection.items ?? [])
    .filter(item => item?.slug && item.tackType?.slug)
    .map(item => `/${item!.tackType!.slug}/${item!.slug}`)
}

export default defineNuxtConfig({

  modules: ['@nuxt/eslint'],

  devtools: { enabled: true },

  app: {
    head: {
      title: 'nixie',
      htmlAttrs: { lang: 'uk' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Читання та математика для малечі' },
        { name: 'theme-color', content: '#f7bbcf' },
        // Added to the home screen, Nixie opens full screen like an app: no address bar to wander off through, more height.
        // iPhone/iPad read these tags (and the apple-touch-icon), Android reads the manifest.
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: 'Nixie' },
        // «default»: the page starts below the status bar, nothing hides under the clock or the notch
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` },
        { rel: 'icon', type: 'image/svg+xml', href: `${base}icon.svg` },
        { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` },
        { rel: 'manifest', href: `${base}manifest.webmanifest` },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // Server-only (not under `public`): the Contentful token never reaches the browser.
    // Filled from NUXT_CONTENTFUL_SPACE_ID / NUXT_CONTENTFUL_ACCESS_TOKEN / NUXT_CONTENTFUL_ENVIRONMENT.
    contentful: {
      spaceId: '',
      accessToken: '',
      environment: 'master',
    },
  },

  experimental: {
    // Typed route names/params: useRoute('type-task').params.task is a string
    typedPages: true,
  },
  compatibilityDate: '2025-07-15',

  nitro: {
    hooks: {
      async 'prerender:routes'(routes) {
        for (const route of await lessonRoutes()) routes.add(route)
      },
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: { stylistic: true },
  },
})
