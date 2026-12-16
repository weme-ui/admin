import type { Ref, ShallowRef } from 'vue'
import type { MenuDescriptor, MetaDescriptor } from './menu'
import type { ModuleDescriptor } from './module'
import type { SpaceDescriptor } from './space'
import { useLocalStorage } from '@vueuse/core'
import { shallowRef } from 'vue'

/**
 * 运行时注册表数据存储
 */
export interface RegistryStore {
  /**
   * 当前激活的空间和模块
   */
  state: Ref<RegistryActiveState>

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
   * 注册的模块菜单元数据列表
   */
  meta: ShallowRef<MetaDescriptor[]>
}

/**
 * 当前激活的空间和模块
 */
interface RegistryActiveState {
  space: string
  module: string
}

/**
 * 运行时状态键
 */
const REGISTRY_STATE_KEY = 'weme-runtime-state'

/**
 * 创建注册表数据存储
 */
export function createRegistryStore(): RegistryStore {
  return {
    state: useLocalStorage<RegistryActiveState>(REGISTRY_STATE_KEY, {
      space: 'main',
      module: '',
    }),

    spaces: shallowRef<SpaceDescriptor[]>([]),
    modules: shallowRef<ModuleDescriptor[]>([]),
    menus: shallowRef<MenuDescriptor[]>([]),
    meta: shallowRef<MetaDescriptor[]>([]),
  }
}
