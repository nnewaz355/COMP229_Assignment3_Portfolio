import { defineConfig, minifySync } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'compression'
const { PORT = 3000 } = process.env;

const minifiedDevModulePaths = [
  '/MainRouter.jsx',
  '/core/Home.jsx',
  '/core/Menu.jsx',
]

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'dev-compression',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(compression())
      },
    },
    {
      name: 'minify-selected-dev-modules',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const pathname = req.url?.split('?')[0]
          if (!minifiedDevModulePaths.includes(pathname)) {
            return next()
          }

          const originalEnd = res.end
          res.end = function (chunk, encoding, callback) {
            const contentType = this.getHeader('Content-Type')
            if (
              (typeof chunk !== 'string' && !Buffer.isBuffer(chunk)) ||
              typeof contentType !== 'string' ||
              !contentType.includes('javascript')
            ) {
              return originalEnd.call(this, chunk, encoding, callback)
            }

            const source = Buffer.isBuffer(chunk) ? chunk.toString('utf8') : chunk
            const result = minifySync(pathname, source, {
              compress: true,
              mangle: true,
              sourcemap: false,
            })
            this.setHeader('Content-Length', Buffer.byteLength(result.code))
            return originalEnd.call(this, result.code, encoding, callback)
          }

          next()
        })
      },
    },
  ],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${PORT}`,
        changeOrigin: true,
      },
      '/auth': {
        target: `http://localhost:${PORT}`,
        changeOrigin: true,
      },
    },
  },
  optimizeDeps: {
    rolldownOptions: {
      output: {
        minify: true,
      },
    },
  },
  build: {
    emptyOutDir: true,
    outDir: "../dist/app"
  },

})
