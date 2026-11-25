import type { IconifyIconProps } from '@iconify/vue'

export interface GlobalWorkspaceSwitchItem {
  id: string
  icon?: IconifyIconProps
  label: string
  description?: string
}

export interface GlobalWorkspaceSwitchProps {
  class?: any
}
