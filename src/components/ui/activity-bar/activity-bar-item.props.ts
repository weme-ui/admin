import type { RovingFocusItemProps } from 'reka-ui'
import type { ActivityBarItemStyleSlots } from './activity-bar-item.style'

export interface ActivityBarItem {
  id: string
  slot?: 'default' | 'bottom'
  label?: string
  tooltip?: string
  icon: string
  activeIcon?: string
  path: string
  disabled?: boolean
  chipped?: boolean
}

export interface ActivityBarItemProps
  extends Omit<RovingFocusItemProps, 'as' | 'asChild'>, ActivityBarItem {
  class?: any
  ui?: Partial<ActivityBarItemStyleSlots>
}
