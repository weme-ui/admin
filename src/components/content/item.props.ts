import type { IconifyIconProps } from '@iconify/vue'
import type { ContentItemStyleSlots } from './item.style'

export interface ContentItemProps {
  icon?: IconifyIconProps['icon']
  label?: string
  description?: string
  expand?: boolean
  linkable?: boolean
  underline?: boolean
  class?: any
  ui?: Partial<ContentItemStyleSlots>
}
