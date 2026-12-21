<script lang="ts" setup>
import type { SettingsItemProps } from './settings-item.props'
import { Primitive } from 'reka-ui'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useSettingsItemStyle } from './settings-item.style'

const props = defineProps<SettingsItemProps>()

const ui = computed(() =>
  useSettingsItemStyle({
    linkable: toBoolValue(props.linkable),
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] || 'settings-item'"
    :class="ui.root()"
  >
    <div :class="ui.wrapper()">
      <slot v-if="!!$slots.icon || !!icon" name="icon">
        <UiIconTile v-if="icon" :icon="icon" variant="soft" :class="ui.icon()" />
      </slot>

      <div
        v-if="!!$slots.header || !!$slots.label || !!$slots.description || !!label || !!description"
        :class="ui.header()"
      >
        <h4 v-if="$slots.label || label" :class="ui.label()">
          <slot name="label">
            {{ label }}
          </slot>
        </h4>
        <p v-if="$slots.description || description" :class="ui.description()">
          <slot name="description">
            {{ description }}
          </slot>
        </p>
      </div>
    </div>

    <div v-if="!!$slots.default || !!linkable" :class="cn(ui.content(), props.class)">
      <slot>
        <UiIcon v-if="!!linkable" name="mingcute:right-line" />
      </slot>
    </div>
  </Primitive>
</template>
