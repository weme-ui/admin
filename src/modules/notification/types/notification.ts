import type { IconifyIconProps } from '@iconify/vue'

export type NotificationStatus = 'unread' | 'read'

export interface NotificationCatalog {
  id: string
  name: string
  icon?: IconifyIconProps['icon']
}

export interface Notification {
  id: string
  catalog?: NotificationCatalog
  title: string
  description: string
  createdAt: string
}
