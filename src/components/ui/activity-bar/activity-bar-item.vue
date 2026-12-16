<script lang="ts" setup>
import type { ActivityBarItemProps } from './activity-bar-item.props'
import { reactivePick } from '@vueuse/core'
import { Motion } from 'motion-v'
import { RovingFocusItem } from 'reka-ui'
import { toBoolAriaValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import AnimatedToggleIcon from '../animated-toggle-icon/animated-toggle-icon.vue'
import Float from '../float/float.vue'
import Tooltip from '../tooltip/tooltip.vue'
import { useActivityBarItemStyle } from './activity-bar-item.style'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ActivityBarItemProps>()
const delegated = reactivePick(props, 'active', 'focusable', 'tabStopId', 'allowShiftKey')

const ui = useActivityBarItemStyle()
</script>

<template>
  <Tooltip
    :content="description || name"
    :ui="{ trigger: cn(ui.root(), props.ui?.root, props.class) }"
    side="right"
    as-child
  >
    <RovingFocusItem
      v-bind="delegated"
      :aria-label="name"
      :aria-current="toBoolAriaValue(active)"
      :disabled="disabled"
      as-child
    >
      <Motion
        :while-hover="!active ? { scale: 1.15, transition: { duration: 0.1 } } : undefined"
        :while-press="!active ? { scale: 0.9, transition: { duration: 0.15 } } : undefined"
        as="button"
        @click="$emit('click', $event)"
      >
        <Float v-if="chipped" placement="top-right" offset="1px">
          <span :class="cn(ui.chip(), props.ui?.chip)" />
        </Float>

        <AnimatedToggleIcon
          v-if="icon"
          :active="active"
          :icon="icon"
          :active-icon="activeIcon"
          :class="ui.icon()"
        />
      </Motion>
    </RovingFocusItem>
  </Tooltip>
</template>
