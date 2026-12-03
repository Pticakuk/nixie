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
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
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
