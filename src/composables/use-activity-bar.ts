import type { DeepReadonly } from 'vue'
import type { ActivityBarItem } from '~/components/ui/activity-bar/activity-bar-item.props'
import type { Module } from '~/runtime/types'
import { createSharedComposable } from '@vueuse/core'
import { reactive } from 'vue'

export const useActivityBar = createSharedComposable(() => {
  const writable: ActivityBarItem[] = reactive<ActivityBarItem[]>([])
  const items: DeepReadonly<ActivityBarItem[]> = readonly(writable)

  if (import.meta.hot) {
    import.meta.hot.data.activityItems = writable
    import.meta.hot.accept()
  }

  function setItems(modules: Module[]): void {
    writable.splice(
      0,
      writable.length,
      ...modules.map((m) => ({
        id: m.id,
        slot: m.slot,
        label: m.name,
        tooltip: m.description,
        icon: m.icon,
        activeIcon: m.activeIcon,
        path: m.path,
      })),
    )
  }

  function toggleChipped(id: string, tooltip?: string): void {
    const item = writable.find((i) => i.id === id)
    console.log('toggleChipped: [toggle] id:', id, 'found:', !!item, 'before:', item?.chipped) // ①
    if (item) {
      item.chipped = !item.chipped
      console.log('[toggle] after:', item.chipped) // ②
      if (tooltip) {
        item.tooltip = tooltip
      }
    }
  }

  return {
    items,
    setItems,
    toggleChipped,
  }
})
