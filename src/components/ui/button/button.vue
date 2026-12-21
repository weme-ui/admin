<script lang="ts" setup>
import type { ButtonProps } from './button.props'
import { useMousePressed } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { computed, toRef, useTemplateRef } from 'vue'
import { toBoolAriaValue, toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useButtonStyle } from './button.style'

const props = withDefaults(defineProps<ButtonProps>(), {
  as: 'button',
  type: 'button',
  variant: 'solid',
  color: 'default',
  size: 'md',
  loadingIcon: 'ri:loader-line',
  scalable: true,
})

const buttonRef = useTemplateRef<HTMLButtonElement>('buttonRef')
const { pressed } = useMousePressed({ target: buttonRef })

const isLoading = toRef(() => !!props.loading)
const isDisabled = toRef(() => !!props.disabled || isLoading.value)

const ui = computed(() =>
  useButtonStyle({
    variant: props.variant,
    color: props.color,
    size: props.size,
    disabled: isDisabled.value,
    loading: isLoading.value,
    scalable: toBoolValue(props.scalable),
    unstyled: toBoolValue(props.unstyled),
  }),
)
</script>

<template>
  <Primitive
    ref="buttonRef"
    data-slot="button"
    :as="as"
    :as-child="asChild"
    :type="type"
    :aria-pressed="toBoolAriaValue(pressed)"
    :aria-busy="toBoolAriaValue(isLoading)"
    :aria-disabled="toBoolAriaValue(isDisabled)"
    :tabindex="tabIndex || 0"
    :disabled="isDisabled"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <template v-if="isLoading">
      <slot name="loading-icon" v-bind="{ loadingIcon }">
        <Icon :name="loadingIcon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
      <template v-if="loadingText || label">
        <slot name="loading-text" v-bind="{ label, loadingText }">
          {{ loadingText || label }}
        </slot>
      </template>
    </template>
    <template v-else>
      <slot name="icon" :icon="icon" :pressed="pressed">
        <Icon v-if="icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
      <slot :label="label" name="label">
        {{ label }}
      </slot>
    </template>

    <slot />
  </Primitive>
</template>
