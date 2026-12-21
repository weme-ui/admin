<script lang="ts" setup>
import type { MenuDescriptor } from '~/runtime/types'
import type { UserMenuProps } from './user-menu.props'
import { toBoolDataAttrValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useUserMenuStyle } from './user-menu.style'

const props = defineProps<UserMenuProps>()
const ui = useUserMenuStyle()

const { t } = useI18n()
const { api } = useRuntimeAPI()

const menus = computed(() => {
  return api.module.getMenus((menu) => menu.module === 'account')
})

const router = useRouter()

function handleMenuClick(menu: MenuDescriptor) {
  if (menu.path) {
    router.push(menu.path)
  }
}
</script>

<template>
  <UiPopover :content="{ side: 'bottom' }" :ui="{ content: ui.popover() }" as-child>
    <template #default="{ open }">
      <button
        type="button"
        :data-active="toBoolDataAttrValue(open)"
        :class="cn(ui.trigger(), props.class)"
      >
        <UiAvatar :src="avatar" :fallback="username?.[0]">
          <template v-if="unread" #extend>
            <UiFloat placement="top-right" offset="3px">
              <UiChip variant="accent" size="sm" />
            </UiFloat>
          </template>
        </UiAvatar>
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

      <template v-for="(group, index) in menus" :key="group.id">
        <ul :class="ui.group()">
          <template v-for="menu in group.children" :key="menu.id">
            <li :class="ui.item()" @click="handleMenuClick(menu)">
              <UiIcon v-if="menu.icon" :name="menu.icon" :class="ui.itemIcon()" />
              <span :class="ui.itemLabel()">{{ t(menu.label) }}</span>
            </li>
          </template>
        </ul>
        <div v-if="index < menus.length - 1" :class="ui.separator()" />
      </template>

      <div :class="ui.separator()" />

      <ul :class="ui.group()">
        <li :class="ui.item()">
          <UiIcon name="mingcute:exit-line" :class="ui.itemIcon()" />
          <span :class="ui.itemLabel()">{{ t('account.logout') }}</span>
        </li>
      </ul>
    </template>
  </UiPopover>
</template>
