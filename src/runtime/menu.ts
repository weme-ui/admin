import type { RouteRecordRaw } from 'vue-router'
import type { Prettify } from './types'

/**
 * 模块菜单类型
 */
export type MenuType = 'group' | 'index' | 'page' | 'action'

/**
 * 模块菜单
 */
export interface MenuDescriptor {
  id: string
  space: string
  module: string
  type: MenuType
  label: string
  description?: string
  icon?: string
  activeIcon?: string
  path?: string
  sort: number
  hidden?: boolean
  children?: MenuDescriptor[]
}

/**
 * 路由元数据描述符
 */
export interface MetaDescriptor {
  id: string
  space: string
  module: string
  label: string
  description?: string
  icon?: string
}

/**
 * 注册模块菜单选项
 */
export type ModuleMenuOptions = Prettify<
  Partial<
    Pick<MenuDescriptor, 'type' | 'description' | 'icon' | 'activeIcon' | 'sort' | 'hidden'>
  > & {
    id: string
    label: string
    children?: ModuleMenuOptions[]
  }
>

/**
 * 注册模块设置选项
 */
export type ModuleSettingsOptions = Prettify<
  Partial<Pick<MenuDescriptor, 'description' | 'icon' | 'activeIcon'>> & {
    id: string
    label: string
    view: RouteRecordRaw['component']
  }
>

const MENU_TYPE = {
  INDEX: 'index',
  PAGE: 'page',
  GROUP: 'group',
  ACTION: 'action',
} as const

const MENU_TYPE_ORDER = {
  [MENU_TYPE.INDEX]: 0,
  [MENU_TYPE.PAGE]: 1,
  [MENU_TYPE.GROUP]: 2,
  [MENU_TYPE.ACTION]: 3,
} as const

/**
 * 创建模块菜单 ID
 *
 * @param menuId 模块菜单 ID
 * @param parentId 父级模块菜单 ID
 * @returns 模块菜单 ID
 */
export function makeMenuId(menuId: string, parentId?: string): string {
  return parentId ? `${parentId}.${menuId}` : menuId
}

/**
 * 创建模块菜单类型
 *
 * @param menuId 模块菜单 ID
 * @param children 子级模块菜单
 * @returns 模块菜单类型
 */
export function makeMenuType(menuId: string, children?: ModuleMenuOptions[]): MenuType {
  if (menuId.endsWith(MENU_TYPE.INDEX)) {
    return MENU_TYPE.INDEX
  } else if (menuId.startsWith('#')) {
    return MENU_TYPE.ACTION
  } else if (children && children.length > 0) {
    if (
      children.some((child) => child.id === MENU_TYPE.INDEX) ||
      children.filter((child) => child.id.startsWith('#')).length === children.length
    ) {
      return MENU_TYPE.PAGE
    }

    return MENU_TYPE.GROUP
  }

  return MENU_TYPE.PAGE
}

/**
 * 创建模块菜单路径
 *
 * @param menuId 模块菜单 ID
 * @param menuType 模块菜单类型
 * @returns 模块菜单路径
 */
export function makeMenuPath(menuId: string, menuType: MenuType): string {
  if (menuType === MENU_TYPE.INDEX || menuType === MENU_TYPE.PAGE) {
    const parts: string[] = menuId.split('.').filter(Boolean)
    while (parts[parts.length - 1] === 'index') parts.pop()

    return `/${parts.join('/')}`
  }

  return ''
}

/**
 * 获取模块菜单的首个子菜单
 *
 * @param menu 模块菜单描述符
 * @returns 模块菜单描述符
 */
export function getMenuFirstChild(menu: MenuDescriptor): MenuDescriptor {
  if (!menu.children || menu.children.length === 0) {
    return menu
  }

  const available = (m: MenuDescriptor) => {
    if (!m.hidden) return true
    if (m.type === MENU_TYPE.INDEX) return true
    if (m.type === MENU_TYPE.PAGE) return true

    return false
  }

  const hasChildren = menu.children.some(available)
  if (hasChildren) {
    const children = menu.children.filter(available).toSorted(sortMenu)
    if (children.length > 0) {
      return getMenuFirstChild(children[0])
    }
  }

  return menu
}

/**
 * 排序模块菜单
 *
 * @param a 模块菜单 A
 * @param b 模块菜单 B
 * @returns 排序结果
 */
export function sortMenu(a: MenuDescriptor, b: MenuDescriptor): number {
  if (b.hidden) return 1

  const orderByType = MENU_TYPE_ORDER[a.type] - MENU_TYPE_ORDER[b.type]
  if (orderByType !== 0) return orderByType

  return (a.sort || 0) - (b.sort || 0)
}

/**
 * 扩展路由元数据
 *
 * @param routes 路由
 * @param meta 元数据
 * @param parent 父级路径
 * @returns 扩展后的路由
 */
export function extendRoutesMeta(
  routes: RouteRecordRaw[],
  meta: MetaDescriptor[],
  parent: string = '',
) {
  const extendedRoutes: RouteRecordRaw[] = []

  for (const r of routes) {
    const route = { ...r }
    const path = (parent + (parent ? '/' : '') + route.path)
      .replace(/^\//, '')
      .replace(/\/$/, '')
      .replace(/\/\//g, '/')
    const id = path.replace(/\//g, '.')

    const matched = meta.find((m) => {
      if (path === '' || path.startsWith(':') || route.meta?.isLayout === true) return false
      return id === m.id
    })

    if (matched) {
      route.meta = {
        ...route.meta,
        id: matched.id,
        space: matched.space,
        module: matched.module,
        label: matched.label,
        description: matched.description,
        icon: matched.icon,
      }
    }

    if (route.children && route.children.length > 0) {
      route.children = extendRoutesMeta(route.children, meta, path)
    }

    extendedRoutes.push(route)
  }

  return extendedRoutes
}
