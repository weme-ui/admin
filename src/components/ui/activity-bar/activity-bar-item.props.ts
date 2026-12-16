import type { RovingFocusItemProps } from 'reka-ui'
import type { ModuleDescriptor } from '~/runtime/types'
import type { ActivityBarItemStyleSlots } from './activity-bar-item.style'

export interface ActivityBarItem extends Omit<
  ModuleDescriptor,
  'space' | 'module' | 'sort' | 'hidden'
> {
  disabled?: boolean
  chipped?: boolean
}

export interface ActivityBarItemProps
  extends Omit<RovingFocusItemProps, 'as' | 'asChild'>, ActivityBarItem {
  class?: any
  ui?: Partial<ActivityBarItemStyleSlots>
}
