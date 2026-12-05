import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), ['API_PROXY_TARGET', 'CLIENT_BASE_PATH'])
  const directory = (env.CLIENT_BASE_PATH || '').replace(/^\/+|\/+$/g, '')
  const base = directory ? `/${directory}/` : '/'
  const target = env.API_PROXY_TARGET || 'http://127.0.0.1:8000'
  const backendPath = (url) => url.slice(base.length - 1)
  const forward = { target, rewrite: backendPath }
  const proxy = {
    [base + 'api']: {
      ...forward,
      bypass(req) {
        if (/^\/api\/(?:admin|auth)(?:[/?]|$)/.test(backendPath(req.url))) return false
      },
    },
    [base + 'storage']: forward,
  }

  return {
    plugins: [react()],
    base,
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
