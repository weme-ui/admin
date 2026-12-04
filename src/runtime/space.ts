import type { ComputedRef, ShallowRef } from 'vue'
import type { RuntimeStateHandler } from './state'
import type { RuntimeCallback, RuntimeHooksInstance, Space, UserSpaceOptions } from './types'
import { computed, getCurrentInstance } from 'vue'
import { useRuntimeState } from './state'

/**
 * Internal spaces
 */
const INTERNAL_SPACES: Space[] = [
  {
    id: 'main',
    type: 'internal',
    name: '默认空间',
    icon: 'brand:weme',
    color: 'var(--accent-9)',
    sort: -100,
  },
  {
    id: 'app',
    type: 'internal',
    name: '应用设计',
    icon: 'lucide-extended:pencil-sparkles-filled',
    color: 'var(--clay-9)',
    sort: -100,
  },
]

/**
 * The space manager
 */
export class SpaceManager {
  private hooks: RuntimeHooksInstance
  private stateHandler: RuntimeStateHandler
  private spacesRef: ShallowRef<Space[]>

  constructor(spacesRef: ShallowRef<Space[]>, hooks: RuntimeHooksInstance) {
    const { space } = useRuntimeState()

    this.hooks = hooks
    this.stateHandler = space
    this.spacesRef = spacesRef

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
   * Get the available spaces
   *
   * @returns The available spaces
   */
  get list(): ComputedRef<Space[]> {
    return computed(() =>
      this.spacesRef.value.filter((s) => !s.hidden).toSorted((a, b) => a.sort - b.sort),
    )
  }

  /**
   * Get the active space
   *
   * @returns The active space
   */
  get active() {
    return computed(() => this.state.value())
  }

  /**
   * Check if the space is active
   *
   * @param spaceId The space ID
   * @returns Whether the space is active
   */
  isActive(spaceId: string) {
    return this.state.isActive(spaceId)
  }

  /**
   * Set the active space
   *
   * @param spaceId The space ID
   */
  setActive(spaceId: string | undefined) {
    if (spaceId !== undefined && this.spacesRef.value.some((s) => s.id === spaceId)) {
      this.state.update(spaceId)
      this.hooks.callHook('space:activate', spaceId)
    }
  }

  /**
   * Register a user space
   *
   * @internal
   * @param options The space options
   * @returns The registered space
   */
  async register(options: UserSpaceOptions): Promise<Space> {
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
    this.hooks.hook('runtime:mount', () => {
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
export function defineSpace(options: UserSpaceOptions): RuntimeCallback {
  if (!options.id || options.id.trim() === '') {
    throw new Error('Space ID is required')
  }
  if (!options.name || options.name.trim() === '') {
    throw new Error('Space name is required')
  }

  return (ctx) => {
    ctx.spaces.register(options).then((space) => {
      ctx.hooks.callHook('space:ready', space, ctx)
    })
  }
}

interface UseSpacesReturn {
  spaces: ComputedRef<Space[]>
  activeSpace: ComputedRef<string>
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
