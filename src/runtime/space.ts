import type { ComputedRef, Ref } from 'vue'
import type { RuntimeCallback, RuntimeHooksInstance, Space, UserSpaceOptions } from './types'
import { computed, getCurrentInstance, ref } from 'vue'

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
  private spacesRef: Ref<Space[]>
  private activeSpaceRef: Ref<string>

  constructor(spacesRef: Ref<Space[]>, hooks: RuntimeHooksInstance) {
    this.hooks = hooks
    this.spacesRef = spacesRef
    this.activeSpaceRef = ref('main')

    this.bindHooks()
  }

  /**
   * Get the available spaces
   *
   * @returns The available spaces
   */
  get list(): ComputedRef<Space[]> {
    return computed(() => this.spacesRef.value.filter((s) => !s.hidden))
  }

  /**
   * Get the active space
   *
   * @returns The active space
   */
  get active() {
    return computed(() => this.activeSpaceRef.value)
  }

  /**
   * Check if the space is active
   *
   * @param spaceId The space ID
   * @returns Whether the space is active
   */
  isActive(spaceId: string) {
    return this.activeSpaceRef.value === spaceId
  }

  /**
   * Set the active space
   *
   * @param spaceId The space ID
   */
  setActive(spaceId: string) {
    if (
      this.spacesRef.value.some((s) => s.id === spaceId) &&
      this.activeSpaceRef.value !== spaceId
    ) {
      this.activeSpaceRef.value = spaceId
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
      color: options.color || 'var(--accent-9)',
      sort: options.sort || 1,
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
  setActiveSpace: (spaceId: string) => void
}

/**
 * Use the spaces context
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
    setActiveSpace: (spaceId: string) => spaces.setActive(spaceId),
  }
}
