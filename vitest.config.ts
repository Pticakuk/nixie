import { defineConfig } from 'vitest/config'

// Game logic lives in plain TS utils, so unit tests run in Node without the Nuxt runtime.
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
})
