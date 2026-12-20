import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET } = loadEnv(mode, 'frontend', 'API_')

  return {
    root: 'frontend',
    // Relative assets work both at the domain root and on the existing Pages site.
    base: './',
    plugins: [react()],
    server: {
      'host': true,
      'allowedHosts': true,
      proxy: {
        '^/api(?:/|$)': { target: API_PROXY_TARGET || 'http://localhost:5000' },
      },
    },
    build: { outDir: '../dist', emptyOutDir: true },
  }
})
