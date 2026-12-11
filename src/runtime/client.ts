import type {
  Module,
  ModuleMenu,
  RuntimeCallback,
  RuntimeContext,
  RuntimeHooks,
  Space,
} from './types'
import { resolveValue, fallbackWithLocaleChain } from '@intlify/core-base'
import messages from '@intlify/unplugin-vue-i18n/messages'
import { createHead } from '@unhead/vue/client'
import { createI18n, registerMessageResolver, registerLocaleFallbacker } from 'petite-vue-i18n'
import { createPinia } from 'pinia'
import { createApp, shallowRef } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { registerDevToolsPlugin } from './devtools'
import { loadExtensions } from './extension'
import { Hook } from './hook'
import { MenuRegistry } from './menu'
import { loadMiddlewares } from './middleware'
import { loadModules, ModuleRegistry } from './module'
import { SpaceRegistry } from './space'

interface RuntimeClientOptions {
  rootContainer?: string | Element
}

export function createRuntimeClient(
  App: Component,
  fn?: RuntimeCallback,
  options?: RuntimeClientOptions,
) {
  const { rootContainer = '#app' } = options || {}

  /**
   * Create the runtime context
   *
   * @returns The runtime context
   */
  async function createRuntimeContext(): Promise<RuntimeContext> {
    const spacesRef = shallowRef<Space[]>([])
    const modulesRef = shallowRef<Module[]>([])
    const menusRef = shallowRef<ModuleMenu[]>([])

    const app = createApp(App)
    const head = createHead()
    const pinia = createPinia()
    const router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      scrollBehavior: () => ({ left: 0, top: 0, behavior: 'smooth' }),
      routes: [],
    })

    registerMessageResolver(resolveValue)
    registerLocaleFallbacker(fallbackWithLocaleChain)

    const i18n = createI18n<false>({
      locale: 'zh',
      fallbackLocale: 'en',
      messages,
    })

    const hooks = new Hook<RuntimeHooks>()
    const spaces = new SpaceRegistry(spacesRef, hooks)
    const modules = new ModuleRegistry(modulesRef, menusRef, hooks)
    const menus = new MenuRegistry(menusRef, hooks)

    const context = {
      app,
      router,
      head,
      pinia,
      hooks,
      spaces,
      modules,
      menus,
      i18n: i18n.global,
    }

    await loadModules(context)
    await loadMiddlewares(context)
    await loadExtensions(context)

    await hooks.callHook('runtime:mount', context)
    await fn?.(context)

    app.config.globalProperties.$spaces = spaces
    app.config.globalProperties.$modules = modules

    app.use(head)
    app.use(pinia)
    app.use(router)
    app.use(i18n)

    if (import.meta.env.DEV) {
      registerDevToolsPlugin(app, context)
    }

    return context
  }

  ;(async () => {
    const ctx = await createRuntimeContext()

    ctx.app.mount(rootContainer)

    await ctx.router.isReady()
    await ctx.hooks.callHook('runtime:ready', ctx)
  })()
}
