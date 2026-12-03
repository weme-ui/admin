<script lang="ts" setup>
import type { ActivityBarGroup } from '~/components/ui/activity-bar/activity-bar.props'
import { useDefaultLayoutStyle } from './default.style'

const { spaces, activeSpace, setActiveSpace } = useSpaces()

const ui = useDefaultLayoutStyle()

const active = ref<string | undefined>('dashboard')

const modules = computed(
  () =>
    [
      {
        slot: 'start',
        items: [
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: 'mingcute:home-1-line',
            activeIcon: 'mingcute:home-1-fill',
          },
        ],
      },

      {
        slot: 'end',
        items: [
          {
            id: 'setting',
            label: 'Settings',
            icon: 'mingcute:settings-1-line',
            activeIcon: 'mingcute:settings-1-fill',
          },
        ],
      },
    ] satisfies ActivityBarGroup[],
)
</script>

<template>
  <div :class="ui.root()">
    <UiActivityBar
      v-model:active="active"
      :groups="modules"
      :class="ui.activitybar()"
      :ui="{ header: ui.activitybarHeader() }"
    >
      <template #header>
        <GlobalWorkspaceSwitch
          :active="activeSpace"
          :spaces="spaces"
          @update:active="setActiveSpace"
        />
      </template>
    </UiActivityBar>

    <slot>
      <RouterView />
    </slot>
  </div>
</template>

<style>
body {
  @apply bg-default text-default;
}
</style>
