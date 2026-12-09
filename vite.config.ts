import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // un navegador simulado para las pruebas
    setupFiles: './src/test/setup.ts',
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx', 'src/vite-env.d.ts'],
      // Mínimo exigido: 85% en las cuatro métricas, global y en cada archivo
      thresholds: { statements: 85, branches: 85, functions: 85, lines: 85, perFile: true },
    },
  },
})