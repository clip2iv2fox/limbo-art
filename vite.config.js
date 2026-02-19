import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import viteCompression from 'vite-plugin-compression'

// автоимпорт API и компонентов
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'
  const isPreview = mode === 'preview'

  // Базовый URL для API в зависимости от режима
  const API_URL = isProduction 
    ? 'https://limbo-art.com'  // продакшен
    : 'https://10.2.2.25:8000' // разработка/preview

  // Настройки прокси для всех режимов
  const proxyOptions = {
    target: API_URL,
    changeOrigin: true,
    secure: false,
    ws: true,
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes) => {
        delete proxyRes.headers['strict-transport-security']
      })
    },
  }

  return {
    plugins: [
      vue(),
      
      // Автоимпорт - ОСТАВЛЯЕМ, это нужно для сборки
      AutoImport({
        imports: [
          'vue',
          'vue-router',
          'pinia',
          'vue-i18n',
          {
            'naive-ui': [
              'useDialog',
              'useMessage',
              'useNotification',
              'useModal',
              'useLoadingBar',
              'createDiscreteApi',
              'NButton',
              'NIcon',
              'NFlex',
              'NText',
              'NFormItem',
              'NInput',
              'NInputNumber',
              'NSwitch',
              'NDynamicInput',
            ],
          },
        ],
        vueTemplate: true,
        dirs: [
          'src/utilities',
          'src/composables',
          'src/stores',
          'src/stores/logs',
          'src/stores/settings',
          'src/stores/securityAndAccess',
          'src/stores/hardwareStatus',
          'src/stores/resourceManagement',
          'src/stores/operations',
        ],
      }),

      // Автоимпорт компонентов - ОСТАВЛЯЕМ
      Components({
        resolvers: [NaiveUiResolver()],
      }),

      // Сжатие для продакшена
      viteCompression({
        algorithm: 'gzip',
        ext: '.gz',
        filter: /\.(js|css|html|json|svg|ico|ttf|woff|woff2)$/i,
        deleteOriginFile: false, // НЕ удаляем оригиналы
        threshold: 1024, // сжимаем файлы больше 1KB
      }),
      
      // Дополнительное сжатие brotli для продакшена
      isProduction && viteCompression({
        algorithm: 'brotliCompress',
        ext: '.br',
        filter: /\.(js|css|html|json|svg|ico|ttf|woff|woff2)$/i,
        threshold: 1024,
      }),
    ].filter(Boolean),

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },

    // Настройки для разработки
    server: {
      https: false,
      port: 5173,
      proxy: {
        '/redfish': proxyOptions,
        '/vm': proxyOptions,
        '/kvm': proxyOptions,
        '/console/default': proxyOptions,
        '/styles': proxyOptions,
        '/images': proxyOptions,
        '/bios': proxyOptions,
        '/api': {
          target: API_URL,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        },
      },
    },

    // Настройки для preview (тестирование сборки)
    preview: {
      port: 4173,
      host: true,
      strictPort: true,
      proxy: {
        '/redfish': proxyOptions,
        '/vm': proxyOptions,
        '/kvm': proxyOptions,
        '/console/default': proxyOptions,
        '/styles': proxyOptions,
        '/images': proxyOptions,
        '/bios': proxyOptions,
        '/api': {
          target: API_URL,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        },
      },
    },

    // Настройки сборки для продакшена
    build: {
      target: 'es2015',
      outDir: 'dist',
      assetsDir: 'assets',
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // убираем console.log в проде
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug'],
        },
        format: {
          comments: false, // убираем комментарии
        },
      },
      rollupOptions: {
        output: {
          // Разделяем код на чанки для лучшего кэширования
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              if (id.includes('vue')) {
                return 'vendor-vue'
              }
              if (id.includes('naive-ui')) {
                return 'vendor-naive'
              }
              if (id.includes('axios') || id.includes('vue-i18n')) {
                return 'vendor-utils'
              }
              return 'vendor'
            }
          },
          // Имена файлов с хэшами для кэширования
          entryFileNames: 'assets/[name].[hash].js',
          chunkFileNames: 'assets/[name].[hash].js',
          assetFileNames: 'assets/[name].[hash].[ext]',
        },
      },
      // Предупреждения о размере чанков
      chunkSizeWarningLimit: 1000,
      // Генерируем sourcemaps только для разработки
      sourcemap: !isProduction,
      // Оптимизируем сборку
      reportCompressedSize: false,
    },

    // Оптимизация зависимостей
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'vue-i18n',
        'naive-ui',
        'axios',
      ],
    },

    // Переменные окружения, доступные в клиенте
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    },
  }
})