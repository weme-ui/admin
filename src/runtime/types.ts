import type { VueHeadClient } from '@unhead/vue/types'
import type { Composer } from 'petite-vue-i18n'
import type { Pinia } from 'pinia'
import type { App } from 'vue'
import type { Router, RouteRecordRaw } from 'vue-router'
import type { Hook } from './hook'
import type { MenuRegistry } from './menu'
import type { ModuleRegistry } from './module'
import type { SpaceRegistry } from './space'
import { HOOKS } from './constants'

export type { ModuleRegistry, SpaceRegistry, MenuRegistry }

// ============================================================================
// Runtime
// ============================================================================
// #region runtime

export interface RuntimeContext {
  app: App<Element>
  router: Router
  head: VueHeadClient
  pinia: Pinia
  hooks: RuntimeHooksInstance
  spaces: SpaceRegistry
  modules: ModuleRegistry
  menus: MenuRegistry
  i18n: Composer
}

export interface RuntimeState {
  space: string
  module: string
}

export type RuntimeHooksInstance = Hook<RuntimeHooks>

export interface RuntimeHooks {
  // space
  [HOOKS.SPACE_READY]: (space: Space, ctx: RuntimeContext) => MaybePromise<void>
  [HOOKS.SPACE_ACTIVATE]: (spaceId: string) => MaybePromise<void>

  // module
  [HOOKS.MODULE_REGISTER]: (
    module: Module,
    menus: UserModuleMenu[],
    settings: UserModuleSettings[] | undefined,
    ctx: RuntimeContext,
  ) => MaybePromise<void>
  [HOOKS.MODULE_READY]: (
    module: Module,
    menus: ModuleMenu[],
    ctx: RuntimeContext,
  ) => MaybePromise<void>
  [HOOKS.MODULE_ACTIVATE]: (moduleId: string) => MaybePromise<void>

  // runtime
  [HOOKS.RUNTIME_MOUNT]: (ctx: RuntimeContext) => MaybePromise<void>
  [HOOKS.RUNTIME_READY]: (ctx: RuntimeContext) => MaybePromise<void>
}

export interface RuntimeCallback {
  (ctx: RuntimeContext): MaybePromise<void>
}

// #endregion

// ============================================================================
// Space
// ============================================================================
// #region space

export type SpaceType = 'internal' | 'user'

export interface Space {
  id: string
  type: SpaceType
  name: string
  icon: string
  color: string
  sort: number
  hidden?: boolean
}

export interface UserSpace {
  id: string
  name: string
  icon: string
  color?: string
  sort?: number
}

// #endregion

// ============================================================================
// Module
// ============================================================================
// #region module

export type ModuleSlot = 'default' | 'bottom'

export interface Module {
  id: string
  space: string
  slot: ModuleSlot
  name: string
  description?: string
  icon: string
  activeIcon?: string
  path: string
  sort: number
  hidden?: boolean
}

export type UserModule = Prettify<
  Partial<Omit<Module, 'id' | 'name'>> & {
    id: string
    name: string
    menus: UserModuleMenu[]
    settings?: UserModuleSettings[]
    setup?: () => MaybePromise<void>
  }
>

// #endregion

// ============================================================================
// Menu
// ============================================================================
// #region menu

export type ModuleMenuType = 'group' | 'index' | 'page' | 'action'

export interface ModuleMenu {
  id: string
  space: string
  module: string
  type: ModuleMenuType
  label: string
  description?: string
  path?: string
  icon?: string
  activeIcon?: string
  sort: number
  hidden?: boolean
  children?: ModuleMenu[]
}

export type UserModuleMenu = Prettify<
  Partial<Omit<ModuleMenu, 'id' | 'type' | 'space' | 'module' | 'label' | 'children'>> & {
    id: string
    label: string
    children?: UserModuleMenu[]
  }
>

// #endregion

// ============================================================================
// Module Settings
// ============================================================================
// #region module settings

export type UserModuleSettings = Prettify<
  Partial<Pick<ModuleMenu, 'icon' | 'activeIcon' | 'sort'>> & {
    id: string
    label: string
    view: RouteRecordRaw['component']
  }
>

// #endregion

// ============================================================================
// Meta
// ============================================================================
// #region meta

export interface ModuleMeta {
  id: string
  space: string
  module: string
  name: string
  description?: string
  icon?: string
}

// #endregion

// ============================================================================
// Utilities
// ============================================================================
// #region utilities

export type MaybePromise<T> = T | Promise<T>

export type Prettify<T> = { [K in keyof T]: T[K] } & {}

// #endregion
