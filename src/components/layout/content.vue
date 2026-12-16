<script lang="ts" setup>
import { BreadcrumbItem } from '../ui/breadcrumb/breadcrumb.props'
import { useLayoutContentStyle } from './content.style'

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

const { t } = useI18n()

const breadcrumbs = computed(() => {
  const items: BreadcrumbItem[] = []

  route.matched
    .filter((matched) => matched.meta.isLayout !== true)
    .forEach((matched, index) => {
      if (matched.meta.label && items.some((item) => item.label === matched.meta.label) === false) {
        items.push({
          icon: index === 0 ? matched.meta.icon : undefined,
          label: t(matched.meta.label as string),
        })
      }
    })

  return items
})

const ui = useLayoutContentStyle()
</script>

<template>
  <main :class="ui.root()">
    <header :class="ui.header()">
      <UiButtonGroup variant="ghost" size="sm" gap="none">
        <UiButton :disabled="!canBack" :class="ui.navigation()" @click="router.back()">
          <template #icon="{ pressed }">
            <UiAnimatedToggleIcon
              icon="mingcute:left-line"
              variant="backward"
              :active="pressed"
              :class="ui.navigationIcon()"
            />
          </template>
        </UiButton>

        <UiButton :disabled="!canForward" :class="ui.navigation()" @click="router.forward()">
          <template #icon="{ pressed }">
            <UiAnimatedToggleIcon
              icon="mingcute:right-line"
              variant="forward"
              :active="pressed"
              :class="ui.navigationIcon()"
            />
          </template>
        </UiButton>
      </UiButtonGroup>

      <UiBreadcrumb
        :items="breadcrumbs"
        :ui="{ icon: ui.breadcrumbIcon() }"
        :class="ui.breadcrumb()"
      />

      <div :class="ui.extends()">
        <slot name="header" />
      </div>
    </header>

    <UiScrollArea :scroll-hide-delay="450" :class="ui.content()">
      <slot />
    </UiScrollArea>
  </main>
</template>
