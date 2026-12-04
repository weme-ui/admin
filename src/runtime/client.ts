import type {
  Module,
  ModuleMenu,
  ModuleMeta,
  RuntimeCallback,
  RuntimeContext,
  RuntimeHooks,
  Space,
} from './types'
import { createHead } from '@unhead/vue/client'
import { createPinia } from 'pinia'
import { createApp, shallowRef } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { registerDevToolsPlugin } from './devtools'
import { loadExtensions } from './extension'
import { Hook } from './hook'
import { MenuManager } from './menu'
import { MetaManager } from './meta'
import { loadMiddlewares } from './middleware'
import { loadModules, ModuleManager } from './module'
import { SpaceManager } from './space'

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
    const metaRef = shallowRef<ModuleMeta[]>([])

    const app = createApp(App)
    const head = createHead()
    const pinia = createPinia()
    const router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      scrollBehavior: () => ({ left: 0, top: 0, behavior: 'smooth' }),
      routes: [],
    })

    const hooks = new Hook<RuntimeHooks>()
    const spaces = new SpaceManager(spacesRef, hooks)
    const modules = new ModuleManager(modulesRef, hooks)
    const menus = new MenuManager(menusRef, hooks)
    const meta = new MetaManager(metaRef, hooks)

    const context = {
      app,
      router,
      head,
      pinia,
      hooks,
      spaces,
      modules,
      menus,
      meta,
    }

    await loadModules(context)
    await loadMiddlewares(context)
    await loadExtensions(context)

    await hooks.callHook('runtime:mount', context)
    await fn?.(context)

    app.config.globalProperties.$hooks = hooks
    app.config.globalProperties.$spaces = spaces
    app.config.globalProperties.$modules = modules
    app.config.globalProperties.$menus = menus
    app.config.globalProperties.$meta = meta

    app.use(head)
    app.use(pinia)
    app.use(router)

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
