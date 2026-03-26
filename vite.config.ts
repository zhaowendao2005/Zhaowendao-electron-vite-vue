import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'
import pkg from './package.json'

// 这个配置把 renderer / main / preload / utility process 四套入口统一交给 Vite 管理。
export default defineConfig(({ command, mode }) => {
  fs.rmSync('dist-electron', { recursive: true, force: true })

  const isServe = command === 'serve'
  const isBuild = command === 'build'
  const isWebOnly = mode === 'web'
  const sourcemap = isServe || !!process.env.VSCODE_DEBUG
  const dependencyExternals = Object.keys('dependencies' in pkg ? pkg.dependencies : {})
  const rootDir = path.dirname(fileURLToPath(import.meta.url))
  const alias = {
    '@': path.resolve(rootDir, 'src'),
    '@assets': path.resolve(rootDir, 'src/assets'),
    '@views': path.resolve(rootDir, 'src/views'),
    '@stores': path.resolve(rootDir, 'src/stores'),
    '@shared-types': path.resolve(rootDir, 'public/sharedTypes'),
  }
  const resolvePath = (relativePath: string) =>
    fileURLToPath(new URL(relativePath, import.meta.url))

  return {
    plugins: [
      tailwindcss(),
      vue(),
      ...(!isWebOnly
        ? electron([
            {
              entry: 'electron/main/index.ts',
              onstart({ startup }) {
                if (process.env.VSCODE_DEBUG) {
                  console.log('[startup] Electron App')
                } else {
                  startup()
                }
              },
              vite: {
                resolve: {
                  alias,
                },
                build: {
                  sourcemap,
                  minify: isBuild,
                  outDir: 'dist-electron/main',
                  emptyOutDir: false,
                  lib: {
                    formats: ['es'],
                  },
                  rollupOptions: {
                    external: dependencyExternals,
                  },
                },
              },
            },
            {
              entry: 'electron/preload/index.ts',
              vite: {
                resolve: {
                  alias,
                },
                build: {
                  sourcemap: sourcemap ? 'inline' : undefined,
                  minify: isBuild,
                  outDir: 'dist-electron/preload',
                  emptyOutDir: false,
                  lib: {
                    formats: ['cjs'],
                  },
                  rollupOptions: {
                    external: dependencyExternals,
                    output: {
                      entryFileNames: 'index.mjs',
                    },
                  },
                },
              },
            },
            {
              entry: 'electron/utilityprocess/app-worker/entry.ts',
              vite: {
                resolve: {
                  alias,
                },
                build: {
                  sourcemap,
                  minify: isBuild,
                  outDir: 'dist-electron/utilityprocess/app-worker',
                  emptyOutDir: false,
                  lib: {
                    formats: ['cjs'],
                  },
                  rollupOptions: {
                    external: dependencyExternals,
                    output: {
                      entryFileNames: 'entry.cjs',
                    },
                  },
                },
              },
            },
          ])
        : []),
    ],
    publicDir: false,
    resolve: {
      alias: {
        '@': resolvePath('./src'),
        '@assets': resolvePath('./src/assets'),
        '@views': resolvePath('./src/views'),
        '@stores': resolvePath('./src/stores'),
        '@shared-types': resolvePath('./public/sharedTypes'),
      },
    },
    server:
      process.env.VSCODE_DEBUG &&
      (() => {
        const url = new URL(pkg.debug.env.VITE_DEV_SERVER_URL)
        return {
          host: url.hostname,
          port: +url.port,
        }
      })(),
    test: {
      // 组件测试默认需要浏览器环境，这里直接用 jsdom，后面写 Vue 测试不用再单独指定。
      environment: 'jsdom',
      globals: true,
      include: ['src/**/*.{test,spec}.ts'],
      passWithNoTests: true,
    },
    clearScreen: false,
  }
})
