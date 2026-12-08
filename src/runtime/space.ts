import type { ComputedRef, Ref, ShallowRef } from 'vue'
import type {
  MaybePromise,
  RuntimeCallback,
  RuntimeContext,
  RuntimeHooksInstance,
  RuntimeState,
  Space,
  UserSpace,
} from './types'
import { useLocalStorage } from '@vueuse/core'
import { computed, getCurrentInstance } from 'vue'
import { DEFAULT_RUNTIME_STATE, HOOKS, INTERNAL_SPACES, RUNTIME_STATE_KEY } from './constants'

/**
 * The space registry
 */
export class SpaceRegistry {
  private state: Ref<RuntimeState>
  private hooks: RuntimeHooksInstance
  private spacesRef: ShallowRef<Space[]>

  constructor(spacesRef: ShallowRef<Space[]>, hooks: RuntimeHooksInstance) {
    this.hooks = hooks
    this.spacesRef = spacesRef
    this.state = useLocalStorage<RuntimeState>(RUNTIME_STATE_KEY, DEFAULT_RUNTIME_STATE)

    this.bindHooks()
  }

  /**
   * The space event listeners
   */
  get on() {
    return {
      ready: (handler: (space: Space, ctx: RuntimeContext) => MaybePromise<void>) => {
        this.hooks.hook(HOOKS.SPACE_READY, handler)
      },
      activate: (handler: (spaceId: string) => MaybePromise<void>) => {
        this.hooks.hook(HOOKS.SPACE_ACTIVATE, handler)
      },
    }
  }

  /**
   * Get the available spaces
   *
   * @returns The available spaces
   */
  get list(): Readonly<ComputedRef<Space[]>> {
    return computed(() =>
      this.spacesRef.value.filter((s) => !s.hidden).toSorted((a, b) => a.sort - b.sort),
    )
  }

  /**
   * Get the active space
   *
   * @returns The active space
   */
  get active(): Readonly<ComputedRef<string>> {
    return computed(() => this.state.value.space)
  }

  /**
   * Check if the space is active
   *
   * @param spaceId The space ID
   * @returns Whether the space is active
   */
  isActive(spaceId: string) {
    return this.state.value.space === spaceId
  }

  /**
   * Set the active space
   *
   * @param spaceId The space ID
   */
  setActive(spaceId: string | undefined) {
    if (spaceId !== undefined && this.spacesRef.value.some((s) => s.id === spaceId)) {
      this.state.value.space = spaceId
      this.hooks.callHook(HOOKS.SPACE_ACTIVATE, spaceId)
    }
  }

  /**
   * Register a user space
   *
   * @internal
   * @param options The space options
   * @returns The registered space
   */
  async register(options: UserSpace): Promise<Space> {
    if (this.spacesRef.value.some((s) => s.id === options.id)) {
      throw new Error(`Space ${options.id} already registered`)
    }

    const newSpace: Space = {
      id: options.id,
      type: 'user',
      name: options.name,
      icon: options.icon,
      color: options.color ?? 'var(--accent-9)',
      sort: options.sort ?? 1,
    }

    this.spacesRef.value.push(newSpace)

    return newSpace
  }

  /**
   * Bind the hooks
   */
  private bindHooks() {
    this.hooks.hook(HOOKS.RUNTIME_MOUNT, () => {
      this.spacesRef.value = [...INTERNAL_SPACES]
    })
  }
}

/**
 * Define a space
 *
 * @param options The space options
 * @returns The user callback
 */
export function defineSpace(options: UserSpace): RuntimeCallback {
  if (!options.id || options.id.trim() === '') {
    throw new Error('Space ID is required')
  }
  if (!options.name || options.name.trim() === '') {
    throw new Error('Space name is required')
  }

  return (ctx) => {
    ctx.spaces.register(options).then((space) => {
      ctx.hooks.callHook(HOOKS.SPACE_READY, space, ctx)
    })
  }
}

interface UseSpacesReturn {
  spaces: Readonly<ComputedRef<Space[]>>
  activeSpace: Readonly<ComputedRef<string>>
  isActiveSpace: (spaceId: string) => boolean
  setActiveSpace: (spaceId: string | undefined) => void
}

/**
 * Use the spaces context
 *
 * @returns The spaces context
 * @throws If useSpaces is not used within a component
 * @throws If spaces are not available
 */
export function useSpaces(): UseSpacesReturn {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useSpaces must be used within a component')
  }

  const spaces = instance.appContext.config.globalProperties.$spaces
  if (!spaces) {
    throw new Error('Spaces are not available')
  }

  return {
    spaces: spaces.list,
    activeSpace: spaces.active,
    isActiveSpace: (spaceId: string) => spaces.isActive(spaceId),
    setActiveSpace: (spaceId: string | undefined) => spaces.setActive(spaceId),
  }
}
