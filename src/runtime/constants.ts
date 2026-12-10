import type { RuntimeState, Space } from './types'

export const RUNTIME_STATE_KEY = 'weme-state'

export const DEFAULT_RUNTIME_STATE: RuntimeState = {
  space: 'main',
  module: '',
}

/**
 * The hooks constants
 */
export const HOOKS = {
  // runtime
  RUNTIME_MOUNT: 'runtime:mount',
  RUNTIME_READY: 'runtime:ready',

  // space
  SPACE_READY: 'space:ready',
  SPACE_ACTIVATE: 'space:activate',

  // module
  MODULE_REGISTER: 'module:register',
  MODULE_READY: 'module:ready',
  MODULE_ACTIVATE: 'module:activate',
} as const

/**
 * Internal spaces
 */
export const INTERNAL_SPACES: Space[] = [
  {
    id: 'main',
    type: 'internal',
    name: 'common.space.internal.main',
    icon: 'brand:weme',
    color: 'var(--accent-9)',
    sort: -100,
  },
]
