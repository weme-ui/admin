<script lang="ts" setup>
import { toBoolDataAttrValue } from '~/utils/props'
import { GlobalWorkspaceSwitchProps } from './workspace-switch.props'
import { useGlobalWorkspaceSwitchStyle } from './workspace-switch.style'

defineProps<GlobalWorkspaceSwitchProps>()

const active = defineModel<string>('active', { required: true })

const ui = useGlobalWorkspaceSwitchStyle()
</script>

<template>
  <UiPopover :content="{ side: 'right' }" :ui="{ content: ui.content() }">
    <template #default="{ open }">
      <UiTooltip content="切换工作区" side="right" as-child>
        <button :data-active="toBoolDataAttrValue(open)" :class="ui.trigger()">
          <UiIcon name="brand:weme" :class="ui.triggerIcon()" />
        </button>
      </UiTooltip>
    </template>

    <template #content>
      <ul :class="ui.list()">
        <li v-for="space in spaces" :key="space.id">
          <div :class="ui.item()" :style="{ '--space-color': space.color }">
            <UiIcon name="mingcute:dots-line" :class="ui.drag()" />
            <div :class="ui.itemIcon()">
              <UiIcon :name="space.icon" class="text-$space-color" />
            </div>
            <span>{{ space.name }}</span>
            <UiIcon v-if="active === space.id" name="mingcute:check-line" :class="ui.indicator()" />
          </div>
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
