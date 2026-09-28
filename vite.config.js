import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/domain/**/*.js'],
      exclude: ['src/domain/**/tests/**'],
      reporter: ['text', 'html'],
    },
    environment: 'jsdom',
    pool: 'threads',
    setupFiles: ['./src/test/setup.js'],
  },
})
