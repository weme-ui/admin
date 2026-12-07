import type { PrimitiveProps } from 'reka-ui'
import type { DeepReadonly } from 'vue'
import type { ActivityBarItem } from './activity-bar-item.props'
import type { ActivityBarStyleSlots } from './activity-bar.style'

export interface ActivityBarProps extends PrimitiveProps {
  items: DeepReadonly<ActivityBarItem[]>
  active?: string
  defaultActive?: string
  class?: any
  ui?: Partial<ActivityBarStyleSlots>
}

export interface ActivityBarEmits {
  'update:active': [active: string | undefined]
}
