import type { Ref, ShallowRef } from 'vue'
import type { MenuDescriptor } from './menu'
import type { ModuleDescriptor } from './module'
import type { SpaceDescriptor } from './space'
import { useLocalStorage } from '@vueuse/core'
import { shallowRef } from 'vue'

/**
 * 运行时注册表
 */
export interface RegistryContext {
  /**
   * 注册的空间列表
   */
  spaces: ShallowRef<SpaceDescriptor[]>
  /**
   * 注册的模块列表
   */
  modules: ShallowRef<ModuleDescriptor[]>
  /**
   * 注册的模块菜单列表
   */
  menus: ShallowRef<MenuDescriptor[]>
  /**
   * 运行时注册表状态
   */
  state: Ref<RegistryState>
}

/**
 * 运行时注册表状态
 *
 * - space: 当前空间
 * - module: 当前模块
 */
interface RegistryState {
  space: string
  module: string
}

/**
 * 运行时状态键
 */
const REGISTRY_STATE_KEY = 'weme-registry-state'

/**
 * 创建注册表上下文
 */
export function createRegistryContext(): RegistryContext {
  return {
    spaces: shallowRef<SpaceDescriptor[]>([]),
    modules: shallowRef<ModuleDescriptor[]>([]),
    menus: shallowRef<MenuDescriptor[]>([]),
    state: useLocalStorage<RegistryState>(REGISTRY_STATE_KEY, {
      space: 'main',
      module: '',
    }),
  }
}
