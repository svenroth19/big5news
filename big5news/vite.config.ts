import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.VITE_API_FOOTBALL_KEY

  const apiProxyEndpoints = ['fixtures', 'standings', 'predictions', 'transfers']
  const proxy = Object.fromEntries(
    apiProxyEndpoints.map((endpoint) => [
      `/api/${endpoint}`,
      {
        target: 'https://v3.football.api-sports.io',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(`/api/${endpoint}`, `/${endpoint}`),
        headers: { 'x-apisports-key': apiKey },
      },
    ])
  )

  return {
    plugins: [react(), tailwindcss()],
    server: { proxy },
  }
})
 