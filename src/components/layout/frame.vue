<script lang="ts" setup>
import type { LayoutFrameProps } from './frame.props'
import { cn } from '~/utils/styles'
import { useLayoutFrameStyle } from './frame.style'

const props = defineProps<LayoutFrameProps>()
const ui = useLayoutFrameStyle()

const route = useRoute()
const { items, setActivityItems } = useActivityBar()
const { state, spaces, modules, api } = useRuntimeAPI()

watchEffect(() => {
  if (route.meta.space) api.space.setActive(route.meta.space)
  if (route.meta.module) api.module.setActive(route.meta.module)

  setActivityItems(modules.value)
})
</script>

<template>
  <div :class="cn(ui.root(), props.class)">
    <UiActivityBar
      :items="items"
      :active="state.module.value"
      :class="ui.activitybar()"
      :ui="{ header: ui.activitybarHeader() }"
    >
      <template #header>
        <GlobalSpace :active="state.space.value" :items="spaces" />
      </template>
    </UiActivityBar>

    <slot />
  </div>
</template>
