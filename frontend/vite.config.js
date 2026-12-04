import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'API_PROXY_TARGET')
  const target = env.API_PROXY_TARGET || 'http://127.0.0.1:8000'
  const proxy = {
    '^/api/(?:admin|auth)(?:[/?]|$)': { target, bypass: () => false },
    '/api': target,
    '/storage': target,
  }

  return {
    plugins: [react()],
    base: '/',
    server: { host: '127.0.0.1', port: 5173, strictPort: true, proxy },
    preview: { proxy },
    build: {
      rolldownOptions: {
        input: {
          home: fileURLToPath(new URL('./index.html', import.meta.url)),
          testing: fileURLToPath(new URL('./testing/index.html', import.meta.url)),
        },
      },
    },
  }
})
