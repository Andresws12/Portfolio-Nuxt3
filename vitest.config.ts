import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Playwright owns tests/e2e (`pnpm test:e2e`).
    exclude: ['**/node_modules/**', 'tests/e2e/**', '.nuxt/**', '.output/**', 'dist/**'],
  },
})
