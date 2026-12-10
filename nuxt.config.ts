import tailwindcss from '@tailwindcss/vite'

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
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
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

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: { stylistic: true },
  },
})
