// oxlint-disable typescript/consistent-return
import type { PluginOption } from 'vite'
import I18n from '@intlify/unplugin-vue-i18n/vite'
import { unheadVueComposablesImports } from '@unhead/vue'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import WemeUIConfig from '@weme-ui/config'
import MagicString from 'magic-string'
import { resolve } from 'node:path'
import { dirname } from 'node:path/posix'
import { fileURLToPath } from 'node:url'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { ExternalPackageIconLoader, FileSystemIconLoader } from 'unplugin-icons/loaders'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import Components from 'unplugin-vue-components/vite'
import DefineOptions from 'unplugin-vue-define-options/vite'
import { defineConfig, loadEnv } from 'vite'
import VueDevTools from 'vite-plugin-vue-devtools'
import Layouts from 'vite-plugin-vue-layouts'
import { VueRouterAutoImports } from 'vue-router/unplugin'
import VueRouter from 'vue-router/vite'
import pkg from './package.json' with { type: 'json' }

function vitePlugins(...plugins: unknown[]): PluginOption[] {
  return plugins as PluginOption[]
}

const plugins = vitePlugins(
  // https://github.com/vuejs/router
  VueRouter({
    caseSensitive: false,
    trailingSlash: 'always',
    dts: 'src/typed-router.d.ts',
    routesFolder: [
      'src/pages',
      {
        src: 'src/modules',
        filePatterns: '**/pages/**/*',
        path: (file) => {
          const prefix = 'src/modules'
          return file.slice(file.lastIndexOf(prefix) + prefix.length + 1).replace('/pages', '')
        },
      },
    ],
  }),

  // https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue
  Vue({
    features: {
      propsDestructure: true,
      optionsAPI: false,
    },
  }),

  // https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx
  VueJsx(),

  // https://github.com/vue-macros/vue-macros/tree/main/packages/define-options
  DefineOptions(),

  // https://github.com/JohnCampionJr/vite-plugin-vue-layouts
  Layouts({
    pagesDirs: ['src/pages', 'src/modules/**/pages', 'src/modules/**/settings/**'],
  }),

  // https://github.com/antfu/unplugin-auto-import
  AutoImport({
    dts: 'src/auto-imports.d.ts',
    include: [/\.[jt]sx?$/, /\.vue$/],
    imports: [
      'vue',
      VueRouterAutoImports,
      unheadVueComposablesImports,
      {
        'vue-router': ['useLink', 'useRoute', 'useRouter'],
      },
      {
        'petite-vue-i18n': ['useI18n'],
      },
    ],
    dirs: [
      'src/composables',
      {
        glob: 'src/runtime/index.ts',
      },
    ],
    vueTemplate: true,
    viteOptimizeDeps: true,
  }),

  // https://github.com/antfu/unplugin-vue-components
  Components({
    dirs: ['src/components', '../src/components'],
    extensions: ['vue'],
    include: [/\.vue$/, /\.vue\?vue/, /\.vue\.[tj]sx?\?vue/, /\.vue\?v=/],
    directoryAsNamespace: true,
    collapseSamePrefixes: true,
    dts: 'src/components.d.ts',
    types: [
      {
        from: 'vue-router',
        names: ['RouterLink', 'RouterView'],
      },
    ],
    resolvers: [
      IconsResolver({
        componentPrefix: 'icon',
        customCollections: ['@iconify-json/mingcute', 'state'],
      }),
    ],
  }),

  // https://github.com/intlify/vue-i18n
  I18n({
    strictMessage: true,
    runtimeOnly: true,
    compositionOnly: true,
    dropMessageCompiler: true,
    module: 'petite-vue-i18n',
    include: [
      resolve(dirname(fileURLToPath(import.meta.url)), 'src/locales/**'),
      resolve(dirname(fileURLToPath(import.meta.url)), 'src/modules/**/locales/**'),
    ],
  }),

  // https://github.com/unplugin/unplugin-icons
  Icons({
    autoInstall: true,
    compiler: 'vue3',
    customCollections: {
      state: FileSystemIconLoader('./src/assets/state'),
      ...ExternalPackageIconLoader('@iconify-json/mingcute'),
    },
  }),

  // https://github.com/weme-ui/weme-ui
  WemeUIConfig(),

  // https://github.com/unocss/unocss
  UnoCSS(),
)

export default defineConfig(({ mode }) => {
  // eslint-disable-next-line node/prefer-global/process
  const root = process.cwd()

  const { VITE_APP_NAME, VITE_APP_STATE, VITE_APP_URL, VITE_APP_PORT } = loadEnv(mode, root)

  return {
    base: VITE_APP_URL,

    server: {
      port: Number(VITE_APP_PORT),
    },

    resolve: {
      alias: [
        { find: '~', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
        { find: '~~', replacement: fileURLToPath(new URL('.', import.meta.url)) },

        // FIXME: `tsconfig.json` 中的 `paths` 难搞，先注释掉吧
        // Find components in modules: @/account/user-menu.vue -> src/modules/account/components/user-menu.vue
        // {
        //   find: /^@\/([^/]+)\/(.+)$/,
        //   replacement: fileURLToPath(new URL('./src/modules/$1/components/$2', import.meta.url)),
        // },
      ],
    },

    build: {
      target: 'esnext',
      cssCodeSplit: true,
      cssMinify: 'lightningcss',
      minify: 'oxc',
      sourcemap: false,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 800,
      modulePreload: { polyfill: false },
      assetsInlineLimit: 4096,
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return
            if (/[\\/](vue|vue-router|pinia|@vueuse|@unhead)[\\/]/.test(id)) return 'vue-vendor'
            if (id.includes('reka-ui')) return 'ui-vendor'
          },
        },
      },
    },

    oxc: {
      target: 'esnext',
      pure: mode === 'production' ? ['console.log', 'debugger'] : [],
    },

    optimizeDeps: {
      include: [
        '@iconify/vue',
        '@tanstack/vue-form',
        '@vueuse/core',
        '@weme-ui/utilities',
        'clsx',
        'defu',
        'motion-v',
        'reka-ui',
        'reka-ui/namespaced',
        'tailwind-merge',
        'tailwind-variants/lite',
        'valibot',
      ],
    },

    define: {
      __APP_NAME__: JSON.stringify(VITE_APP_NAME),
      __APP_STATE__: JSON.stringify(VITE_APP_STATE),
      __APP_VERSION__: JSON.stringify(pkg.version),
    },

    // https://github.com/vitest-dev/vitest
    test: {
      isolate: false,
      environment: 'happy-dom',
      include: ['test/**/*.test.ts'],
    },

    devtools: {
      apply: 'serve',
    },

    plugins: [
      ...plugins,

      // https://github.com/vuejs/devtools
      mode === 'development' ? VueDevTools() : undefined,

      // Purge comments
      {
        name: 'purge-comments',
        enforce: 'pre',
        transform: (code, id) => {
          if (!id.endsWith('.vue') || !code.includes('<!--')) return

          const s = new MagicString(code)
          // eslint-disable-next-line regexp/no-useless-non-capturing-group, regexp/sort-flags
          s.replace(/<!--(?:.*?)-->/gs, '')

          if (s.hasChanged()) {
            // oxlint-disable-next-line typescript/consistent-return
            return {
              code: s.toString(),
              map: s.generateMap({ source: id, includeContent: true }),
            }
          }
        },
      },
    ],
  }
})
