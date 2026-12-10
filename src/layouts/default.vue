<script lang="ts" setup>
import { useDefaultLayoutStyle } from './default.style'

withDefaults(
  defineProps<{
    container?: boolean
  }>(),
  {
    container: true,
  },
)

const { user } = useAuthUser()
const { items, setActivityItems } = useActivityBar()
const { spaces, activeSpace, setActiveSpace, modules, activeModule, setActiveModule } = useRuntime()

const ui = useDefaultLayoutStyle()
const route = useRoute()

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
        <GlobalSpace :active="activeSpace" :items="spaces" />
      </template>
    </UiActivityBar>

    <template v-if="container">
      <GlobalContainer class="b-l b-l-border">
        <template #actions>
          <AccountMenu v-bind="user" />
        </template>
      </GlobalContainer>
    </template>

    <template v-else>
      <slot />
    </template>
  </div>
</template>

<style>
body {
  @apply bg-default text-default;
}
</style>
