import type { SpaceDescriptor } from '~/runtime/space'

export interface SpaceProps {
  items: SpaceDescriptor[]
  active?: string
  defaultActive?: string
  class?: any
}

export interface SpaceEmits {
  'update:active': [value: string | undefined]
}
