import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/domain/calculation/**/*.js'],
      exclude: ['src/domain/calculation/tests/**'],
      reporter: ['text', 'html'],
    },
    environment: 'jsdom',
    pool: 'threads',
    setupFiles: ['./src/test/setup.js'],
  },
})
