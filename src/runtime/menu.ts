import type { ShallowRef } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import type {
  Module,
  ModuleMenu,
  ModuleMenuType,
  ModuleMeta,
  RuntimeHooksInstance,
  UserModuleMenu,
  UserModuleSettings,
} from './types'
import { setupLayouts } from 'layouts-generated'
import { shallowRef } from 'vue'
import { routes as baseRoutes } from 'vue-router/auto-routes'
import { HOOKS } from './constants'
import { resolveDottedPath } from './utils'

const MODULE_MENU_TYPE_ORDER = {
  index: 0,
  page: 1,
  group: 2,
  action: 3,
}

/**
 * The menu registry
 */
export class MenuRegistry {
  private hooks: RuntimeHooksInstance
  private menusRef: ShallowRef<ModuleMenu[]>
  private metaRef: ShallowRef<ModuleMeta[]>
  private settingsRef: ShallowRef<ModuleMenu[]>
  private settingsViewMap: Map<string, RouteRecordRaw['component']>

  constructor(menusRef: ShallowRef<ModuleMenu[]>, hooks: RuntimeHooksInstance) {
    this.hooks = hooks
    this.menusRef = menusRef
    this.metaRef = shallowRef([])
    this.settingsRef = shallowRef([])
    this.settingsViewMap = new Map()

    this.bindHooks()
  }

  /**
   * Get the first child menu of a menu
   *
   * @param menu The menu
   * @returns The first child menu
   */
  getMenuFirstChild(menu: ModuleMenu): ModuleMenu {
    if (!menu.children || menu.children.length === 0) {
      return menu
    }

    const available = (m: ModuleMenu) => !m.hidden && ['index', 'page'].includes(m.type)
    const hasChildren = menu.children.some(available)

    if (hasChildren) {
      const children = menu.children.filter(available).toSorted((a, b) => {
        const orderByType = MODULE_MENU_TYPE_ORDER[a.type] - MODULE_MENU_TYPE_ORDER[b.type]
        if (orderByType !== 0) return orderByType

        const orderBySort = (a.sort || 0) - (b.sort || 0)
        if (orderBySort !== 0) return orderBySort

        return a.id.localeCompare(b.id)
      })

      if (children.length > 0) {
        return this.getMenuFirstChild(children[0])
      }
    }

    return menu
  }

  /**
   * Prepare menus
   *
   * @param module The module
   * @param menus The user module menus
   * @returns The prepared menus
   */
  private prepareMenus(module: Module, menus: UserModuleMenu[]): ModuleMenu[] {
    const normalized = menus.map((menu) =>
      this.normalizeMenu(module.space, module.id, menu, module.id),
    )
    this.menusRef.value.push(...normalized)

    module.path ||= this.getMenuFirstChild(normalized[0])?.path || ''

    return normalized
  }

  /**
   * Prepare module menus meta data to metaRef
   *
   * @param module The module
   * @param menus The menus
   */
  private prepareMeta(module: Module, menus: ModuleMenu[]) {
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
  }

  /**
   * Prepare settings menus
   *
   * @param module The module
   * @param settings The user module settings
   */
  private prepareSettings(module: Module, settings: UserModuleSettings[]) {
    const menus = settings.map((setting) => {
      const menu = this.normalizeMenu(
        module.space,
        'settings',
        {
          id: setting.id,
          label: setting.label,
          icon: setting.icon,
          activeIcon: setting.activeIcon ?? setting.icon,
          sort: setting.sort ?? 1,
        },
        'settings.' + module.id,
      )

      this.settingsViewMap.set(menu.id, setting.view)

      return menu
    })

    this.settingsRef.value.push({
      id: 'settings.' + module.id,
      type: 'group',
      space: module.space,
      module: 'settings',
      label: module.name,
      description: module.description,
      sort: 1,
      hidden: false,
      children: menus,
    })
  }

  /**
   * Flush settings menus to routes
   *
   * @returns The routes
   */
  private flushSettingsRoutes(): RouteRecordRaw[] {
    const routes: RouteRecordRaw[] = []

    this.settingsRef.value.forEach((setting) => {
      const route: RouteRecordRaw = {
        name: setting.id,
        path: setting.path || '',
        meta: {
          id: setting.id,
          space: setting.space,
          module: setting.module,
          name: setting.label,
          description: setting.description,
          icon: setting.icon,
          layout: 'splitter',
        },
        children: [],
      }

      setting.children?.forEach((child) => {
        if (this.settingsViewMap.has(child.id)) {
          route.children.push({
            name: child.path || child.id,
            path: child.path || this.makeMenuPath(child.id),
            component: this.settingsViewMap.get(child.id)!,
            meta: {
              id: child.id,
              space: setting.space,
              module: setting.module,
              name: child.label,
              description: child.description,
              icon: child.icon,
            },
          })
        }
        routes.push(route)
      })

      this.menusRef.value.push(setting)
    })

    this.settingsRef.value = []
    this.settingsViewMap.clear()

    return routes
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
   * Normalize a user module menu options to a module menu
   *
   * @param moduleId The module id
   * @param menu The user module menu options
   * @param parentId The parent menu id
   * @returns The normalized menu
   */
  private normalizeMenu(
    spaceId: string,
    moduleId: string,
    menu: UserModuleMenu,
    parentId?: string,
  ): ModuleMenu {
    const menuId = this.makeMenuId(menu.id, parentId)
    const menuType = this.makeMenuType(menuId, menu.children)
    const menuPath = ['index', 'page', 'group'].includes(menuType)
      ? this.makeMenuPath(menuId)
      : undefined

    const normalized: ModuleMenu = {
      id: menuId,
      space: spaceId,
      module: moduleId,
      type: menuType,
      label: menu.label,
      description: menu.description,
      icon: menu.icon,
      activeIcon: menu.activeIcon ?? menu.icon,
      path: menuPath,
      sort: menu.sort ?? 1,
      hidden: menu.hidden ?? false,
    }

    if (menu.children && menu.children.length > 0) {
      menu.children.forEach((child) => {
        normalized.children = normalized.children ?? []
        normalized.children.push(this.normalizeMenu(spaceId, moduleId, child, menuId))
      })

      normalized.path = this.getMenuFirstChild(normalized).path
    }

    return normalized
  }

  /**
   * Make a menu id
   *
   * @param menuId The menu id
   * @param parentId The parent menu id
   * @returns The menu id
   */
  private makeMenuId(menuId: string, parentId?: string): string {
    return (parentId ? `${parentId}.${menuId}` : menuId).replace(/#/, '')
  }

  /**
   * Make a menu type
   *
   * @param menuId The menu id
   * @param children The children menus
   * @returns The menu type
   */
  private makeMenuType(menuId: string, children?: UserModuleMenu[]): ModuleMenuType {
    if (menuId === 'index') {
      return 'index'
    } else if (menuId.startsWith('#')) {
      return 'action'
    } else if (children && children.length > 0) {
      if (
        children.some((child) => child.id === 'index') ||
        children.filter((child) => child.id.startsWith('#')).length === children.length
      ) {
        return 'page'
      }

      return 'group'
    }

    return 'page'
  }

  /**
   * Make a menu path
   *
   * @param menuId The menu id
   * @returns The menu path
   */
  private makeMenuPath(menuId: string): string {
    return menuId.includes('.') ? resolveDottedPath(menuId) : ''
  }

  /**
   * Make menus meta data to metaRef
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
    this.hooks.hook(HOOKS.MODULE_REGISTER, (module, menus, settings, ctx) => {
      const prepared = this.prepareMenus(module, menus)

      if (settings && settings.length > 0) {
        this.prepareSettings(module, settings)
      }

      ctx.hooks.callHook(HOOKS.MODULE_READY, module, prepared, ctx)
    })

    this.hooks.hook(HOOKS.MODULE_READY, (module, menus) => {
      this.prepareMeta(module, menus)
    })

    this.hooks.hook(HOOKS.RUNTIME_MOUNT, ({ router }) => {
      const settingsExtendRoutes = this.flushSettingsRoutes()
      const settingsRoutes = baseRoutes.find((route) => route.path === '/settings')

      if (settingsRoutes) {
        settingsRoutes.children = [...(settingsRoutes.children || []), ...settingsExtendRoutes]
      }

      const layoutRoutes = setupLayouts(baseRoutes)
      const extendedRoutes = this.extendRoutes(layoutRoutes)

      extendedRoutes.forEach((route) => {
        router.addRoute(route)
      })
    })
  }
}
