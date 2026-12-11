<script lang="ts" setup>
import type { AccountMenuProps } from './menu.props'
import { toBoolDataAttrValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useAccountMenuStyle } from './menu.style'

const props = defineProps<AccountMenuProps>()
const ui = useAccountMenuStyle()
</script>

<template>
  <UiPopover :content="{ side: 'bottom' }" :ui="{ content: ui.popover() }">
    <template #default="{ open }">
      <button
        type="button"
        :data-active="toBoolDataAttrValue(open)"
        :class="cn(ui.trigger(), props.class)"
      >
        <UiAvatar :src="avatar" :fallback="username?.[0]" />
      </button>
    </template>

    <template #content>
      <div :class="ui.user()">
        <UiAvatar :src="avatar" size="lg" />
        <div :class="ui.profile()">
          <span :class="ui.username()">{{ username }}</span>
          <span :class="ui.userId()">UID: {{ id }}</span>
        </div>
        <UiBadge v-if="role" :label="role" variant="soft" color="accent" class="ml-auto" />
      </div>

      <div :class="ui.separator()" />

      <ul :class="ui.group()">
        <li :class="ui.item()">
          <UiIcon name="mingcute:user-1-line" :class="ui.itemIcon()" />
          <span :class="ui.itemLabel()">个人信息</span>
        </li>
        <li :class="ui.item()">
          <UiIcon name="mingcute:message-2-line" :class="ui.itemIcon()" />
          <span :class="ui.itemLabel()">消息通知</span>
          <UiChip variant="accent" size="sm" />
        </li>
        <li :class="ui.item()">
          <UiIcon name="mingcute:paint-brush-line" :class="ui.itemIcon()" />
          <span :class="ui.itemLabel()">偏好设置</span>
        </li>
      </ul>

      <div :class="ui.separator()" />

      <ul :class="ui.group()">
        <li :class="ui.item()">
          <UiIcon name="mingcute:exit-line" :class="ui.itemIcon()" />
          <span :class="ui.itemLabel()">退出登录</span>
        </li>
      </ul>
    </template>
  </UiPopover>
</template>
