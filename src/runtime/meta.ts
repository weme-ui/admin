import type { ShallowRef } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import type { ModuleMenu, ModuleMeta, RuntimeHooksInstance } from './types'
import { setupLayouts } from 'virtual:generated-layouts'
import { routes } from 'vue-router/auto-routes'
import { HOOKS } from './constants'
import { resolveDottedPath } from './utils'

/**
 * The meta registry
 */
export class MetaRegistry {
  private hooks: RuntimeHooksInstance
  private metaRef: ShallowRef<ModuleMeta[]>

  constructor(metaRef: ShallowRef<ModuleMeta[]>, hooks: RuntimeHooksInstance) {
    this.metaRef = metaRef
    this.hooks = hooks

    this.bindHooks()
  }

  /**
   * Get the meta by id
   *
   * @param id The meta id
   * @returns The meta
   */
  getMeta(id: string): ModuleMeta | undefined {
    return this.metaRef.value.find((m) => m.id === id)
  }

  /**
   * Get the metas
   *
   * @param fn The filter function
   * @returns The metas
   */
  getMetas(fn?: (meta: ModuleMeta) => boolean): ModuleMeta[] {
    return this.metaRef.value.filter((m) => !fn || fn(m))
  }

  /**
   * Extend the routes meta
   *
   * @param routes The routes
   * @param routes The parent
   */
  private extendRoutes(routes: RouteRecordRaw[], parent: string = ''): RouteRecordRaw[] {
    const extendedRoutes: RouteRecordRaw[] = []
    const prev = parent

    for (const r of routes) {
      const route = { ...r }

      const matched = this.metaRef.value.find((m) => {
        if ((!route.name && route.path === '') || route.path === '/') {
          return false
        }

        const path = resolveDottedPath(m.id)
        return route.path.startsWith('/') || (route.name && (route.name as string).startsWith('/'))
          ? path === route.name ||
              path === route.path ||
              `${path}/` === route.path ||
              `${path}/index` === route.path
          : path === `${parent}/${route.path}`
      })

      if (matched) {
        route.meta = {
          ...route.meta,
          id: matched.id,
          space: matched.space,
          module: matched.module,
          name: matched.name,
          description: matched.description,
          icon: matched.icon,
        }
      }

      if (route.children && route.children.length > 0) {
        parent += (
          route.path.startsWith('/') && route.path !== '' ? route.path : `/${route.path}`
        ).replace(/\/$/, '')

        route.children = this.extendRoutes(route.children, parent)
      }
      parent = matched || (route.children && route.children.length > 0) ? prev : ''

      extendedRoutes.push(route)
    }

    return extendedRoutes
  }

  /**
   * Make menus meta
   *
   * @param menus The menus
   */
  private makeMenusMeta(menus: ModuleMenu[]) {
    menus.forEach((menu) => {
      if (!this.metaRef.value.some((m) => m.id === menu.id)) {
        this.metaRef.value.push({
          id: menu.id,
          space: menu.space,
          module: menu.module,
          name: menu.label,
          description: menu.description,
          icon: menu.icon,
        })

        if (menu.children && menu.children.length > 0) {
          this.makeMenusMeta(menu.children)
        }
      }
    })
  }

  /**
   * Bind hooks
   */
  private bindHooks() {
    // Setup routes meta
    this.hooks.hook(HOOKS.RUNTIME_MOUNT, ({ router }) => {
      const layoutRoutes = setupLayouts(routes)
      const extendedRoutes = this.extendRoutes(layoutRoutes)

      extendedRoutes.forEach((route) => {
        router.addRoute(route)
      })
    })

    // Set modules meta
    this.hooks.hook(HOOKS.MODULE_READY, (module, menus) => {
      if (!this.metaRef.value.some((m) => m.id === module.id)) {
        const newMeta: ModuleMeta = {
          id: module.id,
          space: module.space,
          module: module.id,
          name: module.name,
          description: module.description,
          icon: module.icon,
        }

        this.metaRef.value.push(newMeta)

        if (menus && menus.length > 0) {
          this.makeMenusMeta(menus)
        }
      }
    })
  }
}
