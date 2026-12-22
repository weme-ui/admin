<script lang="ts" setup>
import type { ContentItemProps } from './item.props'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useContentItemStyle } from './item.style'

const props = defineProps<ContentItemProps>()
const ui = computed(() =>
  useContentItemStyle({
    linkable: toBoolValue(props.linkable),
    underline: toBoolValue(props.underline),
  }),
)
</script>

<template>
  <div :class="cn(ui.root(), props.ui?.root, props.class)">
    <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <slot v-if="!!$slots.icon || !!icon" name="icon">
        <UiIconTile
          v-if="icon"
          :icon="icon"
          variant="soft"
          :class="cn(ui.icon(), props.ui?.icon)"
        />
      </slot>

      <div
        v-if="!!$slots.header || !!$slots.label || !!$slots.description || !!label || !!description"
        :class="cn(ui.header(), props.ui?.header)"
      >
        <slot name="header">
          <h4 v-if="!!$slots.label || !!label" :class="cn(ui.label(), props.ui?.label)">
            <slot name="label">
              {{ label }}
            </slot>
          </h4>
          <p
            v-if="!!$slots.description || !!description"
            :class="cn(ui.description(), props.ui?.description)"
          >
            <slot name="description">
              {{ description }}
            </slot>
          </p>
        </slot>
      </div>

      <div v-if="!!$slots.default || !!linkable" :class="cn(ui.actions(), props.ui?.actions)">
        <slot>
          <UiIcon v-if="!!linkable" name="mingcute:right-line" />
        </slot>
      </div>
    </div>

    <div v-if="!!$slots.expand && !!expand" :class="cn(ui.expand(), props.ui?.expand)">
      <slot name="expand" />
    </div>

    <div v-if="!!underline" :class="cn(ui.separator(), props.ui?.separator)" />
  </div>
</template>
