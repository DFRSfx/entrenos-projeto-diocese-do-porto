import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { handleSendEmail } from './server/resendHandler'

function resendDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'resend-dev-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/send-email' && req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', async () => {
            try {
              const payload = JSON.parse(body || '{}')
              const result = await handleSendEmail(payload, env)
              res.setHeader('Content-Type', 'application/json')
              res.statusCode = result.success ? 200 : 400
              res.end(JSON.stringify(result))
            } catch (err: any) {
              res.setHeader('Content-Type', 'application/json')
              res.statusCode = 500
              res.end(JSON.stringify({ success: false, message: err?.message || 'Erro interno' }))
            }
          })
          return
        }
        next()
      })
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [vue(), tailwindcss(), resendDevPlugin(env)],
    server: {
      host: '0.0.0.0',
      port: 5173
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  }
})
