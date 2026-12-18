<script lang="ts" setup>
import type { ThemeProviderProps } from './theme-provider.props'
import { watch, watchEffect } from 'vue'
import { useTheme } from '~/composables/use-theme'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ThemeProviderProps>()

const {
  theme,
  radius,
  scaling,
  accent,
  neutral,
  appearance,
  setTheme,
  setRadius,
  setScaling,
  setAccent,
  setNeutral,
  setAppearance,
} = useTheme()

watch(
  () => ({ ...props }),
  (updated, val) => {
    if (updated.name !== val?.name) {
      setTheme(updated.name ?? 'default')
    }
    if (updated.appearance !== val?.appearance) {
      setAppearance(updated.appearance ?? 'auto')
    }
    if (updated.radius !== val?.radius) {
      setRadius(updated.radius ?? 'default')
    }
    if (updated.scaling !== val?.scaling) {
      setScaling(updated.scaling ?? 'default')
    }
    if (updated.accent !== val?.accent) {
      setAccent(updated.accent ?? 'default')
    }
    if (updated.neutral !== val?.neutral) {
      setNeutral(updated.neutral ?? 'default')
    }
  },
)

const html = document.documentElement

watchEffect(() => {
  if (appearance.value === 'auto') {
    html.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches)
  } else {
    html.classList.toggle('dark', appearance.value === 'dark')
  }

  html.setAttribute('data-theme', theme.value)
  html.setAttribute('data-radius', radius.value)
  html.setAttribute('data-scaling', scaling.value)

  if (accent.value && accent.value !== 'default') {
    for (let i = 1; i <= 12; i++) {
      html.style.setProperty(`--custom-accent-${i}`, `var(--${accent.value}-${i})`)
    }
  }

  if (neutral.value && neutral.value !== 'default') {
    for (let i = 1; i <= 12; i++) {
      html.style.setProperty(`--custom-neutral-${i}`, `var(--${neutral.value}-${i})`)
    }
  }
})
</script>

<template>
  <slot />
</template>
