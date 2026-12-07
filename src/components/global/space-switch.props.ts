import type { Space } from '~/runtime/types'

export interface GlobalSpaceSwitchProps {
  items: Space[]
  active?: string
  defaultActive?: string
  class?: any
}

export interface GlobalSpaceSwitchEmits {
  'update:active': [value: string | undefined]
}
