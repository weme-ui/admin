<script lang="ts" setup>
import type { BreadcrumbItem } from '~/components/ui/breadcrumb/breadcrumb.props'
import { usePageContainerStyle } from './container.style'

const route = useRoute()
const router = useRouter()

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
        label: matched.meta.name,
        icon: index === 0 ? matched.meta.icon : undefined,
      })
    }
  })

  return items
})

const ui = usePageContainerStyle()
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
        <UiButton icon="mingcute:left-line" :disabled="!canBack" @click="router.back()" />
        <UiButton icon="mingcute:right-line" :disabled="!canForward" @click="router.forward()" />
      </UiButtonGroup>

      <UiBreadcrumb
        :items="breadcrumbs"
        :ui="{ icon: ui.breadcrumbIcon() }"
        :class="ui.breadcrumbs()"
      />

      <div :class="ui.headerActions()">
        <UiAvatar />
      </div>
    </header>

    <UiScrollArea :class="ui.content()">
      <slot />
    </UiScrollArea>
  </main>
</template>
