import type { VueHeadClient } from '@unhead/vue/types'
import type { Pinia } from 'pinia'
import type { App } from 'vue'
import type { Router } from 'vue-router'
import type { Hook } from './hook'
import type { MenuManager } from './menu'
import type { MetaManager } from './meta'
import type { ModuleManager } from './module'
import type { SpaceManager } from './space'

export type { MetaManager, ModuleManager, SpaceManager, MenuManager }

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
  spaces: SpaceManager
  modules: ModuleManager
  menus: MenuManager
  meta: MetaManager
}

export type RuntimeHooksInstance = Hook<RuntimeHooks>

export interface RuntimeHooks {
  // space
  'space:ready': (space: Space, ctx: RuntimeContext) => MaybePromise<void>
  'space:activate': (spaceId: string) => MaybePromise<void>

  // module
  'module:register': (
    module: Module,
    menus: UserModuleMenuOptions[],
    ctx: RuntimeContext,
  ) => MaybePromise<void>
  'module:ready': (module: Module, menus: ModuleMenu[], ctx: RuntimeContext) => MaybePromise<void>
  'module:activate': (moduleId: string) => MaybePromise<void>

  // menu
  'menu:activate': (menuId: string) => MaybePromise<void>

  // runtime
  'runtime:mount': (ctx: RuntimeContext) => MaybePromise<void>
  'runtime:ready': (ctx: RuntimeContext) => MaybePromise<void>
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

export interface UserSpaceOptions {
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

export type UserModuleOptions = Prettify<
  Partial<Omit<Module, 'id' | 'name'>> & {
    id: string
    name: string
    menus: UserModuleMenuOptions[]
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

export type UserModuleMenuOptions = Prettify<
  Partial<Omit<ModuleMenu, 'id' | 'module' | 'label' | 'children'>> & {
    id: string
    label: string
    children?: UserModuleMenuOptions[]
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
