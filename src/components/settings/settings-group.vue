<script lang="ts" setup>
import type { SettingsGroupProps } from './settings-group.props'
import { Primitive } from 'reka-ui'
import { cn } from '~/utils/styles'
import { useSettingsGroupStyle } from './settings-group.style'

const props = defineProps<SettingsGroupProps>()
const ui = useSettingsGroupStyle()
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(ui.root(), props.class)">
    <div
      v-if="!!$slots.header || !!$slots.title || !!$slots.description || !!title || !!description"
      :class="ui.header()"
    >
      <div :class="ui.headerContent()">
        <slot name="header">
          <h4 v-if="!!$slots.title || !!title" :class="ui.title()">
            <slot name="title">
              {{ title }}
            </slot>
          </h4>
          <p v-if="!!$slots.description || !!description" :class="ui.description()">
            <slot name="description">
              {{ description }}
            </slot>
          </p>
        </slot>
      </div>
      <div v-if="!!$slots.actions" :class="ui.actions()">
        <slot name="actions" />
      </div>
    </div>

    <div :class="ui.content()">
      <slot />
    </div>
  </Primitive>
</template>
