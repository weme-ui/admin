import type { ComputedRef, ShallowRef } from 'vue'
import type { RuntimeStateHandler } from './state'
import type {
  ModuleMenu,
  ModuleMenuType,
  RuntimeHooksInstance,
  UserModuleMenuOptions,
} from './types'
import { useRuntimeState } from './state'
import { resolveDottedPath } from './utils'

const MODULE_MENU_TYPE_ORDER = {
  index: 0,
  page: 1,
  group: 2,
  action: 3,
}

/**
 * The menu manager
 */
export class MenuManager {
  private hooks: RuntimeHooksInstance
  private stateHandler: RuntimeStateHandler
  private moduleHandler: RuntimeStateHandler
  private menusRef: ShallowRef<ModuleMenu[]>

  constructor(menusRef: ShallowRef<ModuleMenu[]>, hooks: RuntimeHooksInstance) {
    const { menu, module } = useRuntimeState()

    this.hooks = hooks
    this.stateHandler = menu
    this.moduleHandler = module
    this.menusRef = menusRef

    this.bindHooks()
  }

  /**
   * Get the state handler
   *
   * @returns The state handler
   */
  get state(): RuntimeStateHandler {
    return this.stateHandler
  }

  /**
   * Get the menus list
   *
   * @returns The menus list
   */
  get list(): Readonly<ComputedRef<ModuleMenu[]>> {
    return computed(() =>
      this.getMenus((m) => {
        if (m.hidden) return false
        return m.space === this.moduleHandler.value()
      }),
    )
  }

  /**
   * Get the active menu
   *
   * @returns The active menu
   */
  get active(): Readonly<ComputedRef<string>> {
    return computed(() => this.state.value())
  }

  /**
   * Check if a menu is active
   *
   * @param menuId The menu id
   * @returns Whether the menu is active
   */
  isActive(menuId: string) {
    return this.state.isActive(menuId)
  }

  /**
   * Set the active menu
   *
   * @param menuId The menu id
   */
  setActive(menuId: string | undefined) {
    if (menuId !== undefined && this.menusRef.value.some((m) => m.id === menuId)) {
      this.state.update(menuId)
      this.hooks.callHook('menu:activate', menuId)
    }
  }

  /**
   * Get a menu by id
   *
   * @param id The menu id
   * @returns The menu
   */
  getMenu(id: string): Readonly<ModuleMenu> | undefined {
    return this.menusRef.value.find((m) => m.id === id)
  }

  /**
   * Get the menus by module id
   *
   * @param moduleId The module id
   * @returns The menus
   */
  getMenus(fn?: (menu: ModuleMenu) => boolean): ModuleMenu[] {
    return this.menusRef.value.filter((m) => !fn || fn(m))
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
      const children = menu.children.filter(available)

      if (children.length > 0) {
        return this.getMenuFirstChild(children[0])
      }
    }

    return menu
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
    menu: UserModuleMenuOptions,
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
      sort: menu.sort ?? 0,
      hidden: menu.hidden ?? false,
    }

    if (menu.children && menu.children.length > 0) {
      menu.children.forEach((child) => {
        normalized.children = normalized.children ?? []
        normalized.children.push(this.normalizeMenu(spaceId, moduleId, child, menuId))
      })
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
  private makeMenuType(menuId: string, children?: UserModuleMenuOptions[]): ModuleMenuType {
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
   * Bind hooks
   */
  private bindHooks() {
    this.hooks.hook('module:register', (module, menus, ctx) => {
      const normalized = menus
        .map((menu) => this.normalizeMenu(module.space, module.id, menu, module.id))
        .toSorted((a, b) => {
          const orderByType = MODULE_MENU_TYPE_ORDER[a.type] - MODULE_MENU_TYPE_ORDER[b.type]
          if (orderByType !== 0) return orderByType

          const orderBySort = (a.sort || 0) - (b.sort || 0)
          if (orderBySort !== 0) return orderBySort

          return a.id.localeCompare(b.id)
        })

      this.menusRef.value.push(...normalized)

      module.path ||= this.getMenuFirstChild(normalized[0])?.path || ''

      // Call module ready hook
      ctx.hooks.callHook('module:ready', module, normalized, ctx)
    })
  }
}

interface UseMenusReturn {
  menus: Readonly<ComputedRef<ModuleMenu[]>>
  activeMenu: Readonly<ComputedRef<string>>
  isActiveMenu: (menuId: string) => boolean
  setActiveMenu: (menuId: string | undefined) => void
}

/**
 * Use the menus context
 *
 * @returns The menus context
 * @throws If useMenus is not used within a component
 * @throws If menus are not available
 */
export function useMenus(): UseMenusReturn {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useMenus must be used within a component')
  }

  const menus = instance.appContext.config.globalProperties.$menus
  if (!menus) {
    throw new Error('Menus are not available')
  }

  return {
    menus: menus.list,
    activeMenu: menus.active,
    isActiveMenu: (menuId: string) => menus.isActive(menuId),
    setActiveMenu: (menuId: string | undefined) => menus.setActive(menuId),
  }
}
