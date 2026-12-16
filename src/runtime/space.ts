import type { ComputedRef } from 'vue'
import type { RuntimeAPIHooksHandler } from './api'
import type { RegistryStore } from './store'
import { computed } from 'vue'
import { RUNTIME_API_HOOKS } from './api'

/**
 * 用户空间作用域
 *
 * - internal: 内部空间
 * - user: 用户空间
 *
 * @default 'internal'
 */
export type SpaceScope = 'internal' | 'user'

/**
 * 用户空间描述信息
 */
export interface SpaceDescriptor {
  id: string
  scope: SpaceScope
  name: string
  icon: string
  color: string
  sort: number
}

/**
 * 用户空间定义
 */
export interface SpaceRegisterOptions {
  id: string
  name: string
  icon?: string
  color?: string
  sort?: number
}

export const DEFAULT_SPACE_ID = 'main'
export const DEFAULT_SPACE_ICON = 'brand:weme'
export const DEFAULT_SPACE_COLOR = 'var(--accent-9)'

const SPACE_SCOPE = {
  INTERNAL: 'internal',
  USER: 'user',
} as const

const SPACE_SCOPE_ORDER = {
  [SPACE_SCOPE.INTERNAL]: 0,
  [SPACE_SCOPE.USER]: 1,
} as const

const INTERNAL_SPACES: SpaceDescriptor[] = [
  {
    id: DEFAULT_SPACE_ID,
    scope: SPACE_SCOPE.INTERNAL,
    name: 'common.space.main',
    icon: DEFAULT_SPACE_ICON,
    color: DEFAULT_SPACE_COLOR,
    sort: -999,
  },
]

/**
 * 用户空间注册表
 */
export class SpaceRegistry {
  private store: RegistryStore
  private hooks: RuntimeAPIHooksHandler

  constructor(store: RegistryStore, hooks: RuntimeAPIHooksHandler) {
    this.hooks = hooks
    this.store = store

    this.bindHooks()
  }

  /**
   * 用户空间列表
   */
  get list(): Readonly<ComputedRef<SpaceDescriptor[]>> {
    return computed(() =>
      this.store.spaces.value.toSorted((a, b) => {
        const order = SPACE_SCOPE_ORDER[a.scope] - SPACE_SCOPE_ORDER[b.scope]
        if (order !== 0) return order
        return a.sort - b.sort
      }),
    )
  }

  /**
   * 当前激活的用户空间 ID
   */
  get active(): Readonly<ComputedRef<string>> {
    return computed(() => this.store.state.value.space)
  }

  /**
   * 检查空间是否激活
   *
   * @param spaceId 用户空间 ID
   * @returns 是否激活
   */
  isActive(spaceId: string): boolean {
    if (this.store.spaces.value.some((s) => s.id === spaceId)) {
      return this.active.value === spaceId
    }
    return false
  }

  /**
   * 设置当前激活的空间
   *
   * @param spaceId 用户空间 ID
   */
  setActive(spaceId: string) {
    const space = this.store.spaces.value.find((s) => s.id === spaceId)

    if (space && !this.isActive(spaceId)) {
      this.store.state.value.space = space.id
      this.hooks.callHook(RUNTIME_API_HOOKS.SPACE_ACTIVATE, space)
    }
  }

  /**
   * 注册用户空间
   *
   * @param options 用户空间注册选项
   * @returns 注册后的用户空间描述信息
   * @throws 如果空间已注册则抛出错误
   */
  async register(options: SpaceRegisterOptions): Promise<SpaceDescriptor> {
    if (!options.id || options.id.trim() === '') {
      throw new Error('Space ID is required')
    }

    if (!options.name || options.name.trim() === '') {
      throw new Error('Space name is required')
    }

    if (this.store.spaces.value.some((s) => s.id === options.id)) {
      throw new Error(`Space ${options.id} already registered`)
    }

    if (this.store.spaces.value.some((s) => s.name === options.name)) {
      throw new Error(`Space ${options.name} already registered`)
    }

    const space: SpaceDescriptor = {
      id: options.id,
      scope: SPACE_SCOPE.USER,
      name: options.name,
      icon: options.icon ?? DEFAULT_SPACE_ICON,
      color: options.color ?? DEFAULT_SPACE_COLOR,
      sort: options.sort ?? this.store.spaces.value.length + 1,
    }

    this.store.spaces.value.push(space)
    this.hooks.callHook(RUNTIME_API_HOOKS.SPACE_REGISTER, space)

    return space
  }

  /**
   * 绑定钩子
   */
  private bindHooks() {
    this.hooks.hook(RUNTIME_API_HOOKS.RUNTIME_MOUNT, () => {
      this.store.spaces.value = [...INTERNAL_SPACES]
    })
  }
}
