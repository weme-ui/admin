<script lang="ts" setup>
import { useDefaultLayoutStyle } from './default.style'

const { spaces, activeSpace, setActiveSpace } = useSpaces()
const { modules, activeModule, setActiveModule } = useModules()
const { items, setItems } = useActivityBar()

setItems(modules.value)

const ui = useDefaultLayoutStyle()
</script>

<template>
  <div :class="ui.root()">
    <UiActivityBar
      :items="items"
      :active="activeModule"
      :class="ui.activitybar()"
      :ui="{ header: ui.activitybarHeader() }"
      @update:active="setActiveModule"
    >
      <template #header>
        <GlobalSpaceSwitch :active="activeSpace" :items="spaces" @update:active="setActiveSpace" />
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
