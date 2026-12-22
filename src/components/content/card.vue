<script lang="ts" setup>
import type { ContentCardProps } from './card.props'
import { cn } from '~/utils/styles'
import { useContentCardStyle } from './card.style'

const props = defineProps<ContentCardProps>()
const ui = useContentCardStyle()
</script>

<template>
  <div :class="cn(ui.root(), props.ui?.root)">
    <div
      v-if="!!caption || !!summary || !!$slots.caption || !!$slots.actions"
      :class="cn(ui.overview(), props.ui?.overview)"
    >
      <div
        v-if="!!caption || !!summary || !!$slots.caption"
        :class="cn(ui.intro(), props.ui?.intro)"
      >
        <slot name="caption">
          <h3 v-if="!!caption" :class="cn(ui.caption(), props.ui?.caption)">{{ caption }}</h3>
          <p v-if="!!summary" :class="cn(ui.summary(), props.ui?.summary)">{{ summary }}</p>
        </slot>
      </div>

      <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
        <slot name="actions" />
      </div>
    </div>

    <div :class="cn(ui.container(), props.ui?.container, props.class)">
      <slot name="content">
        <div
          v-if="
            !!title || !!description || !!$slots.header || !!$slots.title || !!$slots.description
          "
          :class="cn(ui.header(), props.ui?.header)"
        >
          <slot name="header">
            <h4 v-if="!!title || !!$slots.title" :class="cn(ui.title(), props.ui?.title)">
              <slot name="title">
                {{ title }}
              </slot>
            </h4>
            <p
              v-if="!!description || !!$slots.description"
              :class="cn(ui.description(), props.ui?.description)"
            >
              <slot name="description">
                {{ description }}
              </slot>
            </p>
          </slot>
        </div>

        <slot />
      </slot>
    </div>
  </div>
</template>
