import type { IconifyIconProps } from '@iconify/vue'
import type { PrimitiveProps } from 'reka-ui'
import type { ModuleSlot } from '~/runtime/types'
import type { ActivityBarStyleSlots } from './activity-bar.style'

export interface ActivityBarItem {
  id?: string
  slot?: ModuleSlot
  label?: string
  tooltip?: string
  icon?: IconifyIconProps['icon']
  activeIcon?: IconifyIconProps['icon']
  disabled?: boolean
  chipped?: boolean
  onActive?: (item: ActivityBarItem) => void | Promise<void>
  class?: any
}

export interface ActivityBarProps extends PrimitiveProps {
  items: ActivityBarItem[] | ActivityBarItem[][]
  active?: string
  defaultActive?: string
  class?: any
  ui?: Partial<ActivityBarStyleSlots>
}

export interface ActivityBarEmits {
  'update:active': [active: string | undefined]
}
