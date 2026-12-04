<script lang="ts" setup>
import type { Space } from '~/runtime/types'
import { toBoolDataAttrValue } from '~/utils/props'
import { useGlobalWorkspaceSwitchStyle } from './workspace-switch.style'

const props = defineProps<{
  spaces: Space[]
}>()

const activeId = defineModel<string>('active', { required: true })
const active = computed(() => props.spaces.find((s) => s.id === activeId.value))

if (!active.value) {
  throw new Error(`Space with id ${activeId.value} not found`)
}

const ui = useGlobalWorkspaceSwitchStyle()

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
        <li v-for="space in spaces" :key="space.id">
          <button
            type="button"
            :class="ui.item()"
            :style="{ '--space-color': space.color }"
            @click="handleSelect(space.id)"
          >
            <div :class="ui.itemIcon()">
              <UiIcon :name="space.icon" />
            </div>
            {{ space.name }}
            <UiIcon
              v-if="activeId === space.id"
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
