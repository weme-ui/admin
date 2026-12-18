<script lang="ts" setup>
import type { SettingsSectionProps } from './settings-section.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import { useSettingsSectionStyle } from './settings-section.style'

const props = withDefaults(defineProps<SettingsSectionProps>(), {
  as: 'section',
})

const { breakpoint } = useLayoutContent()

const ui = computed(() =>
  useSettingsSectionStyle({
    breakpoint: breakpoint.value,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] || 'settings-section'"
    :data-breakpoint="breakpoint"
    :class="cn(ui.root(), props.class)"
  >
    <div
      v-if="!!$slots.header || !!$slots.title || !!$slots.description || !!title || !!description"
      :class="ui.header()"
    >
      <slot name="header">
        <h3 v-if="!!$slots.title || !!title" :class="ui.title()">
          <slot name="title">
            {{ title }}
          </slot>
        </h3>
        <p v-if="!!$slots.description || !!description" :class="ui.description()">
          <slot name="description">
            {{ description }}
          </slot>
        </p>
      </slot>

      <div v-if="!!$slots.actions" :class="ui.actions()">
        <slot name="actions" />
      </div>
    </div>

    <div :class="ui.content()">
      <slot :breakpoint="breakpoint" />
    </div>
  </Primitive>
</template>
