<script lang="ts" setup>
import { usePageContainerStyle } from './container.style'

const router = useRouter()

const breadcrumbs = computed(() => {
  return [
    {
      label: '内容管理',
    },
    {
      label: '控制台',
    },
  ]
})

const canGoBack = computed(() => {
  router.currentRoute.value
  return !!window.history.state?.back
})

const canGoForward = computed(() => {
  router.currentRoute.value
  return !!window.history.state?.forward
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
        <UiButton icon="mingcute:left-line" :disabled="!canGoBack" @click="router.back()" />
        <UiButton icon="mingcute:right-line" :disabled="!canGoForward" @click="router.forward()" />
      </UiButtonGroup>

      <UiBreadcrumb :items="breadcrumbs" :class="ui.breadcrumbs()" />

      <div :class="ui.headerActions()">
        <UiAvatar />
      </div>
    </header>

    <UiScrollArea :class="ui.content()">
      <slot />
    </UiScrollArea>
  </main>
</template>
