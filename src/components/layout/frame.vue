<script lang="ts" setup>
import type { LayoutFrameProps } from './frame.props'
import { cn } from '~/utils/styles'
import { useLayoutFrameStyle } from './frame.style'

const props = defineProps<LayoutFrameProps>()
const ui = useLayoutFrameStyle()

const { items, setActivityItems } = useActivityBar()
const { spaces, activeSpace, setActiveSpace, modules, activeModule, setActiveModule } = useRuntime()

const route = useRoute()

watchEffect(() => {
  if (route.meta.space) setActiveSpace(route.meta.space)
  if (route.meta.module) setActiveModule(route.meta.module)

  setActivityItems(modules.value)
})
</script>

<template>
  <div :class="cn(ui.root(), props.class)">
    <UiActivityBar
      :items="items"
      :active="activeModule"
      :class="ui.activitybar()"
      :ui="{ header: ui.activitybarHeader() }"
    >
      <template #header>
        <GlobalSpace :active="activeSpace" :items="spaces" />
      </template>
    </UiActivityBar>

    <slot />
  </div>
</template>
