<script lang="ts" setup>
import type { BreadcrumbItem } from '~/components/ui/breadcrumb/breadcrumb.props'
import { useContainerStyle } from './container.style'

const route = useRoute()
const router = useRouter()

const { t } = useI18n()

const canBack = computed(() => {
  router.currentRoute.value
  return !!window.history.state?.back
})
const canForward = computed(() => {
  router.currentRoute.value
  return !!window.history.state?.forward
})

const breadcrumbs = computed(() => {
  const items: BreadcrumbItem[] = []

  route.matched.forEach((matched, index) => {
    if (matched.meta.name && items.some((item) => item.label === matched.meta.name) === false) {
      items.push({
        label: t(matched.meta.name as string),
        icon: index === 0 ? matched.meta.icon : undefined,
      })
    }
  })

  return items
})

const ui = useContainerStyle()
</script>

<template>
  <main :class="ui.root()">
    <header :class="ui.header()">
      <UiButtonGroup
        variant="ghost"
        size="sm"
        gap="none"
        class="[&>button]:w-6 [&>button>svg]:size-4"
      >
        <UiButton :disabled="!canBack" @click="router.back()">
          <template #icon="{ pressed }">
            <UiAnimatedToggleIcon icon="mingcute:left-line" variant="backward" :active="pressed" />
          </template>
        </UiButton>

        <UiButton :disabled="!canForward" @click="router.forward()">
          <template #icon="{ pressed }">
            <UiAnimatedToggleIcon icon="mingcute:right-line" variant="forward" :active="pressed" />
          </template>
        </UiButton>
      </UiButtonGroup>

      <UiBreadcrumb
        :items="breadcrumbs"
        :ui="{ icon: ui.breadcrumbIcon() }"
        :class="ui.breadcrumbs()"
      />

      <div :class="ui.headerActions()">
        <slot name="actions" />
      </div>
    </header>

    <UiScrollArea :class="ui.content()">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </UiScrollArea>
  </main>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateX(10px);
}
.page-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
