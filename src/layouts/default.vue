<script lang="ts" setup>
import { useDefaultLayoutStyle } from './default.style'

const { items, setActivityItems } = useActivityBar()
const { spaces, activeSpace, setActiveSpace, modules, activeModule, setActiveModule } = useRuntime()

const route = useRoute()
const ui = useDefaultLayoutStyle()

watchEffect(() => {
  if (route.meta.space) setActiveSpace(route.meta.space)
  if (route.meta.module) setActiveModule(route.meta.module)

  setActivityItems(modules.value)
})
</script>

<template>
  <div :class="ui.root()">
    <UiActivityBar
      :items="items"
      :active="activeModule"
      :class="ui.activitybar()"
      :ui="{ header: ui.activitybarHeader() }"
    >
      <template #header>
        <GlobalSpaceSwitch :active="activeSpace" :items="spaces" />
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
