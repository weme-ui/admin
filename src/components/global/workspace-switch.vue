<script lang="ts" setup>
import { toBoolDataAttrValue } from '~/utils/props'
import { useGlobalWorkspaceSwitchStyle } from './workspace-switch.style'

const active = ref(false)

const ui = useGlobalWorkspaceSwitchStyle()
</script>

<template>
  <UiPopover
    v-model:open="active"
    :content="{ side: 'right', align: 'start' }"
    :ui="{ content: ui.content() }"
  >
    <UiTooltip content="切换工作区" side="right" as-child>
      <button :data-active="toBoolDataAttrValue(active)" :class="ui.trigger()">
        <UiIcon name="brand:weme" :class="ui.triggerIcon()" />
      </button>
    </UiTooltip>

    <template #content>
      <ul :class="ui.list()">
        <li>
          <div :class="ui.item()">
            <UiIcon name="mingcute:dots-line" :class="ui.drag()" />
            <div :class="ui.itemIcon()">
              <UiIcon name="mingcute:ai-fill" class="text-info" />
            </div>
            <span>内容管理</span>
            <UiIcon name="mingcute:check-line" :class="ui.indicator()" />
          </div>
        </li>
        <li>
          <div :class="ui.item()">
            <UiIcon name="mingcute:dots-line" :class="ui.drag()" />
            <div :class="ui.itemIcon()">
              <UiIcon name="mingcute:edit-2-ai-fill" class="text-puerto" />
            </div>
            <span>应用设计</span>
          </div>
        </li>
        <li>
          <div :class="ui.item()">
            <UiIcon name="mingcute:dots-line" :class="ui.drag()" />
            <div :class="ui.itemIcon()">
              <UiIcon name="mingcute:shopping-bag-2-fill" class="text-clay" />
            </div>
            <span>商城</span>
          </div>
        </li>
        <li>
          <div :class="ui.item()">
            <UiIcon name="mingcute:dots-line" :class="ui.drag()" />
            <div :class="ui.itemIcon()">
              <UiIcon name="mingcute:wechat-fill" class="text-green" />
            </div>
            <span>微信公众号</span>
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
