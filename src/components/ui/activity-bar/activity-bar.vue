<script lang="ts" setup>
import type { ActivityBarItemProps } from './activity-bar-item.props'
import type { ActivityBarEmits, ActivityBarProps } from './activity-bar.props'
import { useVModel } from '@vueuse/core'
import { Primitive, RovingFocusGroup } from 'reka-ui'
import { cn } from '~/utils/styles'
import ActivityBarItem from './activity-bar-item.vue'
import { useActivityBarStyle } from './activity-bar.style'

const props = withDefaults(defineProps<ActivityBarProps>(), { as: 'aside' })
const emits = defineEmits<ActivityBarEmits>()

const active = useVModel<ActivityBarProps, 'active', 'update:active'>(props, 'active', emits, {
  defaultValue: props.defaultActive,
})

const router = useRouter()
const ui = useActivityBarStyle()

function handleActiveChange(item: ActivityBarItemProps) {
  if (active.value === item.id) return
  active.value = item.id
  emits('update:active', item.id)

  if (item.path) {
    router.push(item.path)
  }
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] || 'activity-bar'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <header v-if="!!$slots.header" :class="cn(ui.header(), props.ui?.header)">
      <slot name="header" />
    </header>

    <slot name="content-top" />

    <div :class="cn(ui.content(), props.ui?.content)">
      <RovingFocusGroup orientation="vertical" :class="cn(ui.group(), props.ui?.group)">
        <template
          v-for="(item, idx) in items.filter((i) => i.activity === 'default')"
          :key="`g-${idx}`"
        >
          <ActivityBarItem
            v-bind="item"
            :active="active === item.id"
            @click="handleActiveChange(item)"
          />
        </template>
      </RovingFocusGroup>
    </div>

    <slot name="content-bottom" />

    <footer
      v-if="items.some((i) => i.activity === 'bottom')"
      :class="cn(ui.footer(), props.ui?.footer)"
    >
      <RovingFocusGroup orientation="vertical" :class="cn(ui.group(), props.ui?.group)">
        <template
          v-for="(item, idx) in items.filter((i) => i.activity === 'bottom')"
          :key="`g-${idx}`"
        >
          <ActivityBarItem
            v-bind="item"
            :active="active === item.id"
            @click="handleActiveChange(item)"
          />
        </template>
      </RovingFocusGroup>
    </footer>
  </Primitive>
</template>
