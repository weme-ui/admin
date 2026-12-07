<script lang="ts" setup>
import type { GlobalSpaceSwitchProps, GlobalSpaceSwitchEmits } from './space-switch.props'
import { useVModel } from '@vueuse/core'
import { toBoolDataAttrValue } from '~/utils/props'
import { useGlobalSpaceSwitchStyle } from './space-switch.style'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<GlobalSpaceSwitchProps>()
const emits = defineEmits<GlobalSpaceSwitchEmits>()

const activeId = useVModel<GlobalSpaceSwitchProps, 'active', 'update:active'>(
  props,
  'active',
  emits,
  {
    defaultValue: props.defaultActive,
  },
)
const active = computed(() => props.items.find((s) => s.id === activeId.value))

if (!active.value) {
  throw new Error(`Space with id ${activeId.value} not found`)
}

const ui = useGlobalSpaceSwitchStyle()

function handleSelect(spaceId: string) {
  activeId.value = spaceId
}
</script>

<template>
  <UiPopover :content="{ side: 'right' }" :ui="{ content: ui.content() }">
    <template #default="{ open }">
      <UiTooltip content="切换工作区" side="right" as-child>
        <button
          :data-active="toBoolDataAttrValue(open)"
          :class="ui.trigger()"
          :style="{ '--space-color': active!.color }"
        >
          <UiIcon :name="active!.icon" :class="ui.triggerIcon()" />
        </button>
      </UiTooltip>
    </template>

    <template #content>
      <ul :class="ui.list()">
        <li v-for="item in items" :key="item.id">
          <button
            type="button"
            :class="ui.item()"
            :style="{ '--space-color': item.color }"
            @click="handleSelect(item.id)"
          >
            <div :class="ui.itemIcon()">
              <UiIcon :name="item.icon" />
            </div>
            {{ item.name }}
            <UiIcon
              v-if="activeId === item.id"
              name="mingcute:check-line"
              :class="ui.indicator()"
            />
          </button>
        </li>
      </ul>

      <footer :class="ui.footer()">
        <UiButton
          icon="mingcute:add-line"
          label="创建工作区"
          size="sm"
          variant="plain"
          class="px-sm"
          :ui="{ icon: 'text-accent' }"
        />

        <UiTooltip content="关于工作区">
          <UiButton icon="mingcute:question-line" size="sm" variant="plain" class="px-sm" />
        </UiTooltip>
      </footer>
    </template>
  </UiPopover>
</template>
