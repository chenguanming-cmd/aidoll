import path from 'node:path'
import fs from 'node:fs'
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig(() => {
  const isAppPlus = process.env.UNI_PLATFORM === 'app-plus'
  return {
    base: isAppPlus ? './' : '/',
    envDir: __dirname,
    server: {
      port: 5173,
      host: true,
      strictPort: false,
      hmr: {
        overlay: false
      }
    },
    plugins: [
      // {
      //   name: 'serve-src-static-images',
      //   apply: 'serve',
      //   configureServer(server) {
      //     const imagesDir = path.resolve(__dirname, 'src/static/images')
      //     const prefix = '/static/images/'

      //     server.middlewares.use(async (req, res, next) => {
      //       try {
      //         if (!req.url) return next()

      //         const urlPath = req.url.split('?')[0] || ''
      //         if (!urlPath.startsWith(prefix)) return next()

      //         const rawRelPath = urlPath.slice(prefix.length)
      //         const relPath = decodeURIComponent(rawRelPath)

      //         const filePath = path.resolve(imagesDir, relPath)
      //         const normalizedBase = imagesDir.endsWith(path.sep) ? imagesDir : imagesDir + path.sep
      //         if (!filePath.startsWith(normalizedBase)) {
      //           res.statusCode = 403
      //           res.end('Forbidden')
      //           return
      //         }

      //         const stat = await fs.promises.stat(filePath).catch(() => null)
      //         if (!stat || !stat.isFile()) return next()

      //         const ext = path.extname(filePath).toLowerCase()
      //         const contentType =
      //           ext === '.png'
      //             ? 'image/png'
      //             : ext === '.jpg' || ext === '.jpeg'
      //               ? 'image/jpeg'
      //               : ext === '.gif'
      //                 ? 'image/gif'
      //                 : ext === '.webp'
      //                   ? 'image/webp'
      //                   : ext === '.svg'
      //                     ? 'image/svg+xml'
      //                     : 'application/octet-stream'

      //         res.setHeader('Content-Type', contentType)
      //         fs.createReadStream(filePath).pipe(res)
      //       } catch {
      //         next()
      //       }
      //     })
      //   }
      // },
      uni()
    ],
    resolve: {
      alias: [
        { find: /^@\//, replacement: path.resolve(__dirname, 'src') + '/' }
      ]
    },
    build: isAppPlus
      ? {
          target: 'es2015',
          cssCodeSplit: false,
          emptyOutDir: true,
          rollupOptions: {
            output: {
              inlineDynamicImports: true,
              manualChunks: undefined
            }
          }
        }
      : {
          emptyOutDir: false
        }
  }
}
)
