import { ActivityBarGroup } from '~/components/ui/activity-bar/activity-bar.props'

export function useActivity() {
  const active = ref<string | undefined>()
  const activityGroups = ref<ActivityBarGroup[]>([])

  return {
    active,
    activityGroups,
  }
}
