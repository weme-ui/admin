import type { IconifyIconProps } from '@iconify/vue'
import type { PrimitiveProps } from 'reka-ui'

export interface SettingsItemProps extends PrimitiveProps {
  icon?: IconifyIconProps['icon']
  label?: string
  description?: string
  linkable?: boolean
  class?: any
}
