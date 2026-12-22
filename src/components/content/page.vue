<script lang="ts" setup>
import type { ContentPageProps } from './page.props'
import { cn } from '~/utils/styles'
import { useContentPageStyle } from './page.style'

const props = withDefaults(defineProps<ContentPageProps>(), {
  breakpoint: false,
})

const ui = useContentPageStyle()
const { breakpoint } = useLayoutContent()

const classNames = computed(() => {
  if (props.breakpoint === false) return ''

  switch (breakpoint.value) {
    case 'mobile':
      return props.breakpoint?.mobile
    case 'tablet':
      return props.breakpoint?.tablet
    case 'laptop':
      return props.breakpoint?.laptop
    case 'desktop':
      return props.breakpoint?.desktop
    default:
      return ''
  }
})
</script>

<template>
  <section :data-breakpoint="breakpoint" :class="cn(ui.root(), props.ui?.root, classNames)">
    <div
      v-if="!!$slots.header || !!$slots.title || !!$slots.description || !!title || !!description"
      :class="cn(ui.header(), props.ui?.header)"
    >
      <slot name="header">
        <h3 v-if="!!$slots.title || !!title" :class="cn(ui.title(), props.ui?.title)">
          <slot name="title">
            {{ title }}
          </slot>
        </h3>
        <p
          v-if="!!$slots.description || !!description"
          :class="cn(ui.description(), props.ui?.description)"
        >
          <slot name="description">
            {{ description }}
          </slot>
        </p>
      </slot>

      <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
        <slot name="actions" />
      </div>
    </div>

    <div :class="cn(ui.content(), props.ui?.content, props.class)">
      <slot :breakpoint="breakpoint" />
    </div>
  </section>
</template>
