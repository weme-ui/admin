<script lang="ts" setup>
import type { NavigationMenuItem } from '~/components/ui/navigation-menu/navigation-menu-item.props'
import { SplitterGroup, SplitterPanel, SplitterResizeHandle } from 'reka-ui'
import UserMenu from '~/modules/account/components/user-menu.vue'
import { cn } from '~/utils/styles'
import { useWithSidebarLayoutStyle } from './with-sidebar.style'

const DEFAULT_SIDEBAR_SIZE = 240
const MIN_SIDEBAR_SIZE = 200
const MAX_SIDEBAR_SIZE = 400

const isCollapsed = ref(false)
const sidebarRef = ref<InstanceType<typeof SplitterPanel>>()

const route = useRoute()

const { user } = useAuthUser()
const { menus } = useRuntimeAPI()
const { t } = useI18n()

const items = computed<NavigationMenuItem[]>(() =>
  menus.value.map((menu) => ({
    id: menu.id,
    type: 'label',
    label: t(menu.label as string),
    icon: menu.icon,
    children: menu.children?.map((child) => ({
      id: child.id,
      label: t(child.label as string),
      icon: child.icon,
      activeIcon: child.activeIcon,
      to: child.path,
    })),
  })),
)

const ui = computed(() =>
  useWithSidebarLayoutStyle({
    collapsed: isCollapsed.value,
  }),
)

function toggleSidebar() {
  isCollapsed.value ? sidebarRef.value?.expand() : sidebarRef.value?.collapse()
}
</script>

<template>
  <LayoutFrame>
    <SplitterGroup id="layout-splitter" direction="horizontal" :class="ui.root()">
      <button v-if="isCollapsed" :class="ui.collapseButton()" @click="toggleSidebar()">
        <UiIcon name="mingcute:right-line" />
      </button>

      <SplitterPanel
        id="sidebar-panel"
        ref="sidebarRef"
        :default-size="DEFAULT_SIDEBAR_SIZE"
        :min-size="MIN_SIDEBAR_SIZE"
        :max-size="MAX_SIDEBAR_SIZE"
        size-unit="px"
        :class="ui.sidebarPanel()"
        collapsible
        @collapse="isCollapsed = true"
        @expand="isCollapsed = false"
      >
        <div :class="cn(ui.sidebarView(), 'sidebar-view')">
          <UiScrollArea class="size-full">
            <UiNavigationMenu
              :active="route.path"
              :items="items"
              :ui="{ separator: 'b-default' }"
              class="px-3 py-2"
            />
          </UiScrollArea>
        </div>
      </SplitterPanel>

      <SplitterResizeHandle id="sidebar-resize-handle" :class="ui.resizeHandle()" />

      <SplitterPanel id="content-panel" :class="ui.contentPanel()">
        <LayoutContent>
          <template #header>
            <UserMenu v-bind="user" />
          </template>

          <RouterView v-slot="{ Component, route }">
            <Transition name="page" mode="out-in">
              <Component :is="Component" :key="route.path" />
            </Transition>
          </RouterView>
        </LayoutContent>
      </SplitterPanel>
    </SplitterGroup>
  </LayoutFrame>
</template>

<style>
.sidebar-view {
  background:
    linear-gradient(
        color-mix(in oklab, var(--neutral-2) 85%, transparent),
        color-mix(in oklab, var(--neutral-2) 85%, transparent)
      )
      padding-box,
    linear-gradient(
        135deg,
        var(--border-elevated) 0%,
        var(--border) 45%,
        var(--border-elevated) 100%
      )
      border-box;
}
</style>
