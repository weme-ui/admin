import type { Space } from '~/runtime/types'

export interface GlobalSpaceProps {
  items: Space[]
  active?: string
  defaultActive?: string
  class?: any
}

export interface GlobalSpaceEmits {
  'update:active': [value: string | undefined]
}
