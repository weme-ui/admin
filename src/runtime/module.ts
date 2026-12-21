import type { ComputedRef } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import type { RuntimeAPIHandler, RuntimeAPIHooksHandler } from './api'
import type { ModuleInstaller } from './loader'
import type { MenuDescriptor, ModuleMenuOptions, ModuleSettingsOptions } from './menu'
import type { RegistryStore } from './store'
import type { Prettify } from './types'
import { setupLayouts } from 'virtual:generated-layouts'
import { computed } from 'vue'
import { routes } from 'vue-router/auto-routes'
import { RUNTIME_API_HOOKS } from './api'
import {
  extendRoutesMeta,
  getMenuFirstChild,
  makeMenuId,
  makeMenuPath,
  makeMenuType,
  sortMenu,
} from './menu'
import { DEFAULT_SPACE_ID } from './space'

/**
 * 模块活动栏位置
 *
 * @default 'default'
 */
export type ModuleActivityPosition = 'default' | 'bottom'

/**
 * 模块描述信息
 */
export interface ModuleDescriptor {
  id: string
  space: string
  activity: ModuleActivityPosition
  name: string
  description?: string
  icon: string
  activeIcon?: string
  path: string
  sort: number
  hidden?: boolean
}

/**
 * 注册模块选项
 */
export type RegisterModuleOptions = Prettify<
  Partial<Omit<ModuleDescriptor, 'id' | 'name'>> & {
    id: string
    name: string
    menus: ModuleMenuOptions[]
    settings?: ModuleSettingsOptions[]
    setup?: RuntimeAPIHandler
  }
>

const MODULE_ACTIVATE = {
  DEFAULT: 'default',
  BOTTOM: 'bottom',
} as const

const MODULE_ACTIVITY_ORDER = {
  [MODULE_ACTIVATE.DEFAULT]: 0,
  [MODULE_ACTIVATE.BOTTOM]: 1,
} as const

const DEFAULT_MODULE_ICON = 'mingcute:classify-3-line'
const DEFAULT_MODULE_ACTIVE_ICON = 'mingcute:classify-3-fill'

const DEFAULT_SETTINGS_LAYOUT = 'with-sidebar'

/**
 * 模块注册表
 */
export class ModuleRegistry {
  private store: RegistryStore
  private hooks: RuntimeAPIHooksHandler

  private settings: MenuDescriptor[] = []
  private settingsViewMap: Map<string, RouteRecordRaw['component']> = new Map()

  constructor(store: RegistryStore, hooks: RuntimeAPIHooksHandler) {
    this.store = store
    this.hooks = hooks

    this.bindHooks()
  }

  /**
   * 获取当前用户空间下的模块描述信息列表
   *
   * @returns 模块描述信息列表
   */
  get list(): Readonly<ComputedRef<ModuleDescriptor[]>> {
    return computed(() =>
      this.getModules((m) => {
        if (m.hidden) return false
        return m.space === this.store.state.value.space
      }),
    )
  }

  /**
   * 获取当前激活的模块菜单列表
   *
   * @returns 模块菜单列表
   */
  get menus(): Readonly<ComputedRef<MenuDescriptor[]>> {
    return computed(() =>
      this.getMenus((m) => {
        if (m.hidden) return false
        return m.module === this.store.state.value.module
      }),
    )
  }

  /**
   * 获取当前激活的模块 ID
   *
   * @returns 当前激活的模块 ID
   */
  get active(): Readonly<ComputedRef<string>> {
    return computed(() => this.store.state.value.module)
  }

  /**
   * 检查模块是否激活
   *
   * @param moduleId 模块 ID
   * @returns 是否激活
   */
  isActive(moduleId: string): boolean {
    return this.store.state.value.module === moduleId
  }

  /**
   * 设置当前激活的模块 ID
   *
   * @param moduleId 模块 ID
   */
  setActive(moduleId: string) {
    const module = this.store.modules.value.find((m) => m.id === moduleId)

    if (module && !this.isActive(moduleId)) {
      this.store.state.value.module = moduleId
      this.hooks.callHook(RUNTIME_API_HOOKS.MODULE_ACTIVATE, module)
    }
  }

  /**
   * 获取模块描述信息列表
   *
   * @param fn 筛选函数
   * @returns 模块描述信息列表
   */
  getModules(fn?: (module: ModuleDescriptor) => boolean): ModuleDescriptor[] {
    const modules = this.store.modules.value.filter((m) => !fn || fn(m))

    return modules.toSorted((a, b) => {
      // 隐藏的模块排在后面
      if (b.hidden) return 1

      // 按用户空间排序
      const orderBySpace = a.space.localeCompare(b.space)
      if (orderBySpace !== 0) return orderBySpace

      // 按活动位置排序
      const orderByActivity = MODULE_ACTIVITY_ORDER[a.activity] - MODULE_ACTIVITY_ORDER[b.activity]
      if (orderByActivity !== 0) return orderByActivity

      return (a.sort || 0) - (b.sort || 0)
    })
  }

  /**
   * 获取模块描述信息
   *
   * @param id 模块 ID
   * @returns 模块描述信息
   */
  getModule(id: string): ModuleDescriptor | undefined {
    return this.store.modules.value.find((m) => m.id === id)
  }

  /**
   * 获取模块菜单列表
   *
   * @param fn 筛选函数
   * @returns 模块菜单列表
   */
  getMenus(fn?: (menu: MenuDescriptor) => boolean): MenuDescriptor[] {
    return this.store.menus.value.filter((m) => !fn || fn(m)).toSorted(sortMenu)
  }

  /**
   * 获取模块菜单
   *
   * @param id 模块菜单 ID
   * @returns 模块菜单
   */
  getMenu(id: string): MenuDescriptor | undefined {
    return this.store.menus.value.find((m) => m.id === id)
  }

  /**
   * 注册模块
   *
   * @param options 注册模块选项
   * @returns 注册的模块描述信息
   */
  async register(options: RegisterModuleOptions): Promise<ModuleDescriptor> {
    if (this.store.modules.value.some((m) => m.id === options.id)) {
      throw new Error(`Module ${options.id} already registered`)
    }

    if (options.space && !this.store.spaces.value.some((s) => s.id === options.space)) {
      throw new Error(`Space ${options.space} not found`)
    }

    if (this.store.modules.value.some((m) => m.name === options.name)) {
      throw new Error(`Module name ${options.name} already registered`)
    }

    const module = this.prepareModule(options)
    const menus = options.menus.map((menu) => this.prepareMenu(module, menu, module.id))

    module.path ||= getMenuFirstChild(menus[0])?.path || ''

    this.store.menus.value.push(...menus)
    this.store.meta.value.push({
      id: module.id,
      space: module.space,
      module: module.id,
      label: module.name,
      description: module.description,
      icon: module.icon,
    })

    return module
  }

  /**
   * 准备模块描述信息
   *
   * @param options 注册模块选项
   * @returns 模块描述信息
   */
  private prepareModule(options: RegisterModuleOptions): ModuleDescriptor {
    return {
      id: options.id,
      space: options.space ?? DEFAULT_SPACE_ID,
      activity: options.activity ?? MODULE_ACTIVATE.DEFAULT,
      name: options.name,
      description: options.description,
      icon: options.icon ?? DEFAULT_MODULE_ICON,
      activeIcon:
        options.activeIcon ??
        (options.icon === DEFAULT_MODULE_ICON ? DEFAULT_MODULE_ACTIVE_ICON : options.icon),
      path: options.path ?? '',
      sort: options.sort ?? this.store.modules.value.length + 1,
      hidden: options.hidden ?? false,
    }
  }

  /**
   * 准备模块菜单
   *
   * @param module 模块描述信息
   * @param options 注册模块菜单选项
   * @param parentId 父级模块菜单 ID
   * @returns 模块菜单描述信息
   */
  private prepareMenu(module: ModuleDescriptor, options: ModuleMenuOptions, parentId: string) {
    const menuId = makeMenuId(options.id, parentId)
    const menuType = options.type ?? makeMenuType(menuId, options.children)
    const menuPath = makeMenuPath(menuId, menuType)

    const menu: MenuDescriptor = {
      id: menuId,
      space: module.space,
      module: module.id,
      type: menuType,
      label: options.label,
      icon: options.icon,
      activeIcon: options.activeIcon ?? options.icon,
      path: menuPath,
      sort: options.sort ?? 1,
      hidden: options.hidden ?? false,
    }

    if (options.children && options.children.length > 0) {
      options.children.forEach((child) => {
        menu.children = menu.children ?? []
        menu.children.push(this.prepareMenu(module, child, menu.id))
      })
    }

    // 准备模块菜单元数据
    this.store.meta.value.push({
      id: menu.id,
      space: module.space,
      module: module.id,
      label: options.label,
      description: options.description,
      icon: options.icon,
    })

    return menu
  }

  /**
   * 准备模块设置菜单
   *
   * @param module 模块描述信息
   * @param options 模块设置选项
   */
  private prepareSettings(module: ModuleDescriptor, options: ModuleSettingsOptions[]) {
    const groupId = 'settings.' + module.id
    const groupModule = 'settings'

    const menus = options.map((setting) => {
      const menuId = makeMenuId(setting.id, groupId)
      const menuPath = makeMenuPath(menuId, 'page')
      const menu: MenuDescriptor = {
        id: menuId,
        space: module.space,
        module: groupModule,
        type: 'page',
        label: setting.label,
        icon: setting.icon,
        activeIcon: setting.activeIcon ?? setting.icon,
        path: menuPath,
        sort: 1,
        hidden: false,
      }

      // 准备模块菜单元数据
      this.store.meta.value.push({
        id: menu.id,
        space: module.space,
        module: groupModule,
        label: menu.label,
        description: menu.description,
        icon: menu.icon,
      })

      this.settingsViewMap.set(menuId, setting.view)

      return menu
    })

    const group: MenuDescriptor = {
      id: groupId,
      type: 'group',
      space: module.space,
      module: groupModule,
      label: module.name,
      description: module.description,
      sort: 1,
      hidden: false,
      children: menus,
    }

    this.settings.push(group)
    this.store.meta.value.push({
      id: group.id,
      space: module.space,
      module: groupModule,
      label: group.label,
      description: group.description,
      icon: group.icon,
    })
  }

  /**
   * 刷新模块设置菜单路由
   */
  private flushSettings() {
    const settingsRoutes: RouteRecordRaw[] = []

    this.settings.forEach((group) => {
      const groupPath = group.id.replace(group.module + '.', '')
      const route: RouteRecordRaw = {
        path: groupPath,
        children: [],
      }

      if (group.children && group.children.length > 0) {
        group.children.forEach((child) => {
          if (this.settingsViewMap.has(child.id)) {
            route.children.push({
              name: makeMenuPath(child.id, 'page'),
              path: child.id.replace(group.id + '.', ''),
              meta: {
                layout: DEFAULT_SETTINGS_LAYOUT,
              },
              component: this.settingsViewMap.get(child.id)!,
            })
          }
        })

        settingsRoutes.push(route)

        // 注册设置菜单
        this.store.menus.value.push(group)
      }
    })

    const settingsRoute = routes.find((route) => route.path === '/settings')

    if (settingsRoute) {
      settingsRoute.children = [...(settingsRoute.children || []), ...settingsRoutes]
    }
  }

  /**
   * 绑定钩子
   */
  private bindHooks() {
    //  准备注册模块
    this.hooks.hook(RUNTIME_API_HOOKS.MODULE_REGISTER, (module, options) => {
      if (options.settings && options.settings.length > 0) {
        this.prepareSettings(module, options.settings)
      }
      this.hooks.callHook(RUNTIME_API_HOOKS.MODULE_READY, module)
    })

    // 模块准备就绪
    this.hooks.hook(RUNTIME_API_HOOKS.MODULE_READY, (module) => {
      if (!this.store.modules.value.some((m) => m.id === module.id)) {
        this.store.modules.value.push(module)
      }
    })

    // 运行时挂载
    this.hooks.hook(RUNTIME_API_HOOKS.RUNTIME_MOUNT, ({ router }) => {
      this.flushSettings()

      const layoutRoutes = setupLayouts(routes)
      const extendedRoutes = extendRoutesMeta(layoutRoutes, this.store.meta.value)

      extendedRoutes.forEach((route) => {
        if (!router.hasRoute(route.name as string)) {
          router.addRoute(route)
        }
      })
    })

    // 清理元数据
    this.hooks.hook(RUNTIME_API_HOOKS.RUNTIME_READY, () => {
      this.store.meta.value = []
      this.settings = []
      this.settingsViewMap.clear()
    })
  }
}

/**
 * 定义模块
 *
 * @param options 定义模块选项
 * @returns 模块安装器
 */
export function defineModule(options: RegisterModuleOptions): ModuleInstaller {
  if (!options.id || options.id.trim() === '') {
    throw new Error('Module ID is required')
  }
  if (!options.name || options.name.trim() === '') {
    throw new Error('Module name is required')
  }

  const installer: ModuleInstaller = async (api) => {
    api.module.register(options).then(async (module) => {
      await options.setup?.(api)
      api.hooks.callHook(RUNTIME_API_HOOKS.MODULE_REGISTER, module, options)
    })
  }

  installer.sort = options.sort ?? 0

  return installer
}
