import type { Space } from '~/runtime/types'

export interface SpaceProps {
  items: Space[]
  active?: string
  defaultActive?: string
  class?: any
}

export interface SpaceEmits {
  'update:active': [value: string | undefined]
}
