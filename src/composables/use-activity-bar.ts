import type { DeepReadonly } from 'vue'
import type { ActivityBarItem } from '~/components/ui/activity-bar/activity-bar-item.props'
import type { ModuleDescriptor } from '~/runtime/types'
import { createSharedComposable } from '@vueuse/core'
import { reactive } from 'vue'

export const useActivityBar = createSharedComposable(() => {
  const writable: ActivityBarItem[] = reactive<ActivityBarItem[]>([])
  const items: DeepReadonly<ActivityBarItem[]> = readonly(writable)

  if (import.meta.hot) {
    import.meta.hot.data.activityItems = writable
    import.meta.hot.accept()
  }

  const { t } = useI18n()

  function setActivityItems(modules: ModuleDescriptor[]): void {
    writable.splice(
      0,
      writable.length,
      ...modules.map((m) => ({
        id: m.id,
        activity: m.activity,
        name: t(m.name as string),
        description: t(m.description as string),
        icon: m.icon,
        activeIcon: m.activeIcon,
        path: m.path,
      })),
    )
  }

  function toggleChipped(id: string, tooltip?: string): void {
    const item = writable.find((i) => i.id === id)
    if (item) {
      item.chipped = !item.chipped
      if (tooltip) {
        item.description = tooltip
      }
    }
  }

  return {
    items,
    setActivityItems,
    toggleChipped,
  }
})
