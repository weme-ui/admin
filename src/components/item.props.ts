import type { IconifyIconProps } from '@iconify/vue'
import type { ItemStyleSlots } from './item.style'

export interface ItemProps {
  icon?: IconifyIconProps['icon']
  label?: string
  description?: string
  expand?: boolean
  linkable?: boolean
  underline?: boolean
  class?: any
  ui?: Partial<ItemStyleSlots>
}
