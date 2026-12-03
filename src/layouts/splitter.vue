<script lang="ts" setup>
import type { NavigationMenuItem } from '~/components/ui/navigation-menu/navigation-menu-item.props'
import { SplitterGroup, SplitterPanel, SplitterResizeHandle } from 'reka-ui'
import DefaultLayout from './default.vue'
import { useSplitterLayoutStyle } from './splitter.style'

const DEFAULT_SIDEBAR_SIZE = 280
const MIN_SIDEBAR_SIZE = 240
const MAX_SIDEBAR_SIZE = 400

const isCollapsed = ref(false)
const sidebarRef = ref<InstanceType<typeof SplitterPanel>>()

const ui = computed(() =>
  useSplitterLayoutStyle({
    collapsed: isCollapsed.value,
  }),
)

const menus = computed(
  () =>
    [
      [
        {
          id: 'manage',
          type: 'label',
          label: 'Manage',
          icon: 'mingcute:tool-line',
          children: [
            {
              id: 'users',
              type: 'link',
              label: 'Users',
              icon: 'mingcute:user-3-line',
              to: '/users',
            },
            {
              id: 'roles',
              type: 'link',
              label: 'Roles',
              icon: 'mingcute:safe-lock-line',
              to: '/roles',
            },
          ],
        },
      ],
      [
        {
          id: 'manage',
          type: 'label',
          label: 'Manage',
          icon: 'mingcute:tool-line',
          children: [
            {
              id: 'users',
              type: 'link',
              label: 'Users',
              icon: 'mingcute:user-3-line',
              to: '/users',
            },
            {
              id: 'roles',
              type: 'link',
              label: 'Roles',
              icon: 'mingcute:safe-lock-line',
              to: '/roles',
            },
          ],
        },

        {
          type: 'separator',
          label: 'Separator',
        },

        {
          id: 'users',
          type: 'link',
          label: 'Users',
          icon: 'mingcute:user-3-line',
          to: '/users',
        },
        {
          id: 'roles',
          type: 'link',
          label: 'Roles',
          icon: 'mingcute:safe-lock-line',
          to: '/roles',
        },
      ],
    ] satisfies NavigationMenuItem[][],
)

function toggleSidebar() {
  isCollapsed.value ? sidebarRef.value?.expand() : sidebarRef.value?.collapse()
}
</script>

<template>
  <DefaultLayout>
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
        <div :class="ui.sidebarView()">
          <UiScrollArea class="size-full">
            <UiNavigationMenu :items="menus" :ui="{ separator: 'b-neutral-3' }" class="px-3 py-2" />
          </UiScrollArea>
        </div>
      </SplitterPanel>

      <SplitterResizeHandle id="sidebar-resize-handle" :class="ui.resizeHandle()" />

      <SplitterPanel id="content-panel" :class="ui.contentPanel()">
        <RouterView />
      </SplitterPanel>
    </SplitterGroup>
  </DefaultLayout>
</template>
