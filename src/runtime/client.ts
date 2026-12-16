import type { Component } from 'vue'
import type { RuntimeAPI, RuntimeAPIHooks, RuntimeAPIHandler } from './api'
import { fallbackWithLocaleChain, resolveValue } from '@intlify/core-base'
import messages from '@intlify/unplugin-vue-i18n/messages'
import { createHead } from '@unhead/vue/client'
import { createI18n, registerLocaleFallbacker, registerMessageResolver } from 'petite-vue-i18n'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createRuntimeAPIListener, RUNTIME_API_HOOKS } from './api'
import { registerDevToolsPlugin } from './devtools'
import { Hook } from './hook'
import { loadExtensions, loadMiddlewares, loadModules } from './loader'
import { ModuleRegistry } from './module'
import { SpaceRegistry } from './space'
import { createRegistryStore } from './store'

interface RuntimeClientOptions {
  rootContainer?: string | Element
}

/**
 * 注册消息解析器和本地化回退器
 */
registerMessageResolver(resolveValue)
registerLocaleFallbacker(fallbackWithLocaleChain)

/**
 * 创建运行时客户端
 *
 * @param options 运行时客户端选项
 */
export function createRuntimeClient(
  App: Component,
  fn?: RuntimeAPIHandler,
  options?: RuntimeClientOptions,
) {
  const { rootContainer = '#app' } = options || {}

  /**
   * 创建运行时 API
   */
  async function createRuntimeAPI(): Promise<RuntimeAPI> {
    const hooks = new Hook<RuntimeAPIHooks>()

    const app = createApp(App)
    const head = createHead()
    const pinia = createPinia()
    const store = createRegistryStore()
    const listener = createRuntimeAPIListener(hooks)

    const router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      scrollBehavior: () => ({ left: 0, top: 0, behavior: 'smooth' }),
      routes: [],
    })

    const i18n = createI18n<false>({
      locale: 'zh',
      fallbackLocale: 'en',
      messages,
    })

    const space = new SpaceRegistry(store, hooks)
    const module = new ModuleRegistry(store, hooks)

    const api: RuntimeAPI = {
      app,
      router,
      i18n: i18n.global,
      hooks,
      space,
      module,
      on: listener,
    }

    await loadModules(api)
    await loadExtensions(api)
    await loadMiddlewares(api)

    await fn?.(api)
    await hooks.callHook(RUNTIME_API_HOOKS.RUNTIME_MOUNT, api)

    app.use(head)
    app.use(pinia)
    app.use(router)
    app.use(i18n)

    app.config.globalProperties.$api = api

    if (import.meta.env.DEV) {
      registerDevToolsPlugin(app, api)
    }

    return api
  }

  ;(async () => {
    const api = await createRuntimeAPI()

    api.app.mount(rootContainer)

    await api.router.isReady()
    await api.hooks.callHook(RUNTIME_API_HOOKS.RUNTIME_READY, api)
  })()
}
