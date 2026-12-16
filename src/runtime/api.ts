import type { Composer } from 'petite-vue-i18n'
import type { App, ComputedRef } from 'vue'
import type { Router } from 'vue-router'
import type { Hook } from './hook'
import type { ModuleDescriptor, ModuleRegistry, RegisterModuleOptions } from './module'
import type { SpaceDescriptor, SpaceRegistry } from './space'
import type { MaybePromise, MenuDescriptor } from './types'
import { getCurrentInstance } from 'vue'

/**
 * 运行时 API 回调
 */
export interface RuntimeAPIHandler {
  (api: RuntimeAPI): MaybePromise<void>
}

/**
 * 运行时 API
 */
export interface RuntimeAPI {
  /**
   * Vue App 实例
   */
  app: App<Element>
  /**
   * Vue Router
   */
  router: Router
  /**
   * Vue I18n Global Composer
   */
  i18n: Composer
  /**
   * 用户空间注册表
   */
  space: SpaceRegistry
  /**
   * 用户模块注册表
   */
  module: ModuleRegistry
  /**
   * 运行时 API 钩子
   */
  hooks: RuntimeAPIHooksHandler
  /**
   * 运行时事件监听器
   */
  on: RuntimeAPIListener
}

/**
 * 运行时 API 钩子
 */
export interface RuntimeAPIHooks {
  /**
   * 运行时挂载
   */
  [RUNTIME_API_HOOKS.RUNTIME_MOUNT]: (api: RuntimeAPI) => MaybePromise<void>
  /**
   * 运行时准备就绪
   */
  [RUNTIME_API_HOOKS.RUNTIME_READY]: (api: RuntimeAPI) => MaybePromise<void>

  /**
   * 注册用户空间
   */
  [RUNTIME_API_HOOKS.SPACE_REGISTER]: (space: Readonly<SpaceDescriptor>) => MaybePromise<void>
  /**
   * 用户空间准备就绪
   */
  [RUNTIME_API_HOOKS.SPACE_READY]: (space: Readonly<SpaceDescriptor>) => MaybePromise<void>
  /**
   * 激活用户空间
   */
  [RUNTIME_API_HOOKS.SPACE_ACTIVATE]: (space: Readonly<SpaceDescriptor>) => MaybePromise<void>

  /**
   * 注册用户模块
   */
  [RUNTIME_API_HOOKS.MODULE_REGISTER]: (
    module: ModuleDescriptor,
    options: Readonly<RegisterModuleOptions>,
  ) => MaybePromise<void>
  /**
   * 用户模块准备就绪
   */
  [RUNTIME_API_HOOKS.MODULE_READY]: (module: Readonly<ModuleDescriptor>) => MaybePromise<void>
  /**
   * 激活用户模块
   */
  [RUNTIME_API_HOOKS.MODULE_ACTIVATE]: (module: Readonly<ModuleDescriptor>) => MaybePromise<void>
}

/**
 * 运行时 API 事件监听器
 */
export interface RuntimeAPIListener {
  /**
   * 运行时挂载
   *
   * @emits RUNTIME_API_HOOKS.RUNTIME_MOUNT
   */
  runtimeMount: (handler: RuntimeAPIHooks['runtime:mount']) => void
  /**
   * 运行时准备就绪
   */
  runtimeReady: (handler: RuntimeAPIHooks['runtime:ready']) => void

  /**
   * 注册用户空间
   *
   * @emits RUNTIME_API_HOOKS.SPACE_REGISTER
   */
  spaceRegister: (handler: RuntimeAPIHooks['space:register']) => void
  /**
   * 用户空间准备就绪
   *
   * @emits RUNTIME_API_HOOKS.SPACE_READY
   */
  spaceReady: (handler: RuntimeAPIHooks['space:ready']) => void
  /**
   * 激活用户空间
   *
   * @emits RUNTIME_API_HOOKS.SPACE_ACTIVATE
   */
  spaceActivate: (handler: RuntimeAPIHooks['space:activate']) => void

  /**
   * 注册模块
   *
   * @emits RUNTIME_API_HOOKS.MODULE_REGISTER
   */
  moduleRegister: (handler: RuntimeAPIHooks['module:register']) => void
  /**
   * 用户模块准备就绪
   *
   * @emits RUNTIME_API_HOOKS.MODULE_READY
   */
  moduleReady: (handler: RuntimeAPIHooks['module:ready']) => void
  /**
   * 激活用户模块
   *
   * @emits RUNTIME_API_HOOKS.MODULE_ACTIVATE
   */
  moduleActivate: (handler: RuntimeAPIHooks['module:activate']) => void
}

/**
 * 运行时 API 钩子句柄
 */
export type RuntimeAPIHooksHandler = Hook<RuntimeAPIHooks>

/**
 * 运行时 API 钩子
 */
export const RUNTIME_API_HOOKS = {
  /**
   * 运行时
   */
  RUNTIME_MOUNT: 'runtime:mount',
  RUNTIME_READY: 'runtime:ready',

  /**
   * 用户空间
   */
  SPACE_REGISTER: 'space:register',
  SPACE_READY: 'space:ready',
  SPACE_ACTIVATE: 'space:activate',

  /**
   * 用户模块
   */
  MODULE_REGISTER: 'module:register',
  MODULE_READY: 'module:ready',
  MODULE_ACTIVATE: 'module:activate',
} as const

/**
 * 创建运行时 API 事件监听器
 */
export function createRuntimeAPIListener(hooks: RuntimeAPIHooksHandler): RuntimeAPIListener {
  return {
    /**
     * 运行时挂载
     */
    runtimeMount: (handler: RuntimeAPIHooks['runtime:mount']) => {
      hooks.hook(RUNTIME_API_HOOKS.RUNTIME_MOUNT, handler)
    },
    /**
     * 运行时准备就绪
     */
    runtimeReady: (handler: RuntimeAPIHooks['runtime:ready']) => {
      hooks.hook(RUNTIME_API_HOOKS.RUNTIME_READY, handler)
    },
    /**
     * 注册用户空间
     */
    spaceRegister: (handler: RuntimeAPIHooks['space:register']) => {
      hooks.hook(RUNTIME_API_HOOKS.SPACE_REGISTER, handler)
    },
    /**
     * 用户空间准备就绪
     */
    spaceReady: (handler: RuntimeAPIHooks['space:ready']) => {
      hooks.hook(RUNTIME_API_HOOKS.SPACE_READY, handler)
    },
    /**
     * 激活用户空间
     */
    spaceActivate: (handler: RuntimeAPIHooks['space:activate']) => {
      hooks.hook(RUNTIME_API_HOOKS.SPACE_ACTIVATE, handler)
    },
    /**
     * 注册模块
     */
    moduleRegister: (handler: RuntimeAPIHooks['module:register']) => {
      hooks.hook(RUNTIME_API_HOOKS.MODULE_REGISTER, handler)
    },
    /**
     * 用户模块准备就绪
     */
    moduleReady: (handler: RuntimeAPIHooks['module:ready']) => {
      hooks.hook(RUNTIME_API_HOOKS.MODULE_READY, handler)
    },
    /**
     * 激活用户模块
     */
    moduleActivate: (handler: RuntimeAPIHooks['module:activate']) => {
      hooks.hook(RUNTIME_API_HOOKS.MODULE_ACTIVATE, handler)
    },
  }
}

interface UseRuntimeAPIReturn {
  /**
   * 所有可用用户空间
   */
  spaces: Readonly<ComputedRef<SpaceDescriptor[]>>
  /**
   * 当前激活的用户空间下的所有可用用户模块
   */
  modules: Readonly<ComputedRef<ModuleDescriptor[]>>
  /**
   * 当前激活的用户模块下的所有可用菜单
   */
  menus: Readonly<ComputedRef<MenuDescriptor[]>>
  /**
   * 当前激活的用户空间和模块
   */
  state: {
    /**
     * 当前激活的用户空间
     */
    space: ComputedRef<string>
    /**
     * 当前激活的用户模块
     */
    module: ComputedRef<string>
  }
  /**
   * 运行时 API
   */
  api: RuntimeAPI
}

/**
 * 使用运行时 API
 *
 * @returns 运行时 API
 */
export function useRuntimeAPI(): UseRuntimeAPIReturn {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useRuntimeAPI must be used within a component')
  }

  const api = instance.appContext.config.globalProperties.$api
  if (!api) {
    throw new Error('Runtime API is not available')
  }

  return {
    spaces: api.space.list,
    modules: api.module.list,
    menus: api.module.menus,
    state: {
      space: api.space.active,
      module: api.module.active,
    },
    api,
  }
}
