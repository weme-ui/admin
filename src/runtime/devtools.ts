import type { CustomInspectorNode, InspectorNodeTag } from '@vue/devtools-kit'
import type { App } from 'vue'
import type { RuntimeAPI } from './api'
import { setupDevtoolsPlugin } from '@vue/devtools-api'
import { watch } from 'vue'
import packageJson from '../../package.json' with { type: 'json' }

const PLUGIN_ID = 'weme-ui-admin'
const PLUGIN_NAME = 'Weme UI Admin (Devtools)'
const PLUGIN_LOGO =
  'https://raw.githubusercontent.com/moujinet/assets/refs/heads/main/weme-ui/svg/circle-48.svg'

export function registerDevToolsPlugin(app: App, runtime: RuntimeAPI) {
  setupDevtoolsPlugin(
    {
      id: PLUGIN_ID,
      label: PLUGIN_NAME,
      logo: PLUGIN_LOGO,
      packageName: packageJson.name,
      homepage: packageJson.homepage,
      componentStateTypes: [],
      app,
    },
    (api) => {
      if (typeof api.now !== 'function') {
        // eslint-disable-next-line no-console
        console.debug(
          'You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.',
        )
      }

      const modulesInspectorId = 'inspector-modules:' + PLUGIN_ID

      watch(runtime.space.active, () => {
        api.sendInspectorTree(modulesInspectorId)
        api.sendInspectorState(modulesInspectorId)
      })

      api.addInspector({
        id: modulesInspectorId,
        label: PLUGIN_NAME,
        treeFilterPlaceholder: 'Search modules',
      })

      api.on.getInspectorTree((payload) => {
        if (payload.app === app && payload.inspectorId === modulesInspectorId) {
          const nodes: CustomInspectorNode[] = []

          runtime.space.list.value.forEach((space) => {
            const tags: InspectorNodeTag[] = []

            if (runtime.space.isActive(space.id)) {
              tags.push({
                label: '活跃',
                textColor: 0,
                backgroundColor: 0xd97757,
              })
            }

            tags.push({
              label: space.scope === 'internal' ? '内建' : '用户',
              textColor: 0,
              backgroundColor: 0x3fc1aa,
            })

            nodes.push({
              id: space.id,
              label: runtime.i18n.t(space.name) + ' (' + space.id + ')',
              tags,
              children: runtime.module
                .getModules((m) => m.space === space.id)
                .map((module) => {
                  const tags: InspectorNodeTag[] = []

                  if (module.hidden) {
                    tags.push({
                      label: '隐藏',
                      textColor: 0,
                      backgroundColor: 0xec4899,
                    })
                  }

                  if (runtime.module.isActive(module.id)) {
                    tags.push({
                      label: '活跃',
                      textColor: 0,
                      backgroundColor: 0xd97757,
                    })
                  }

                  tags.push({
                    label: module.activity,
                    textColor: 0,
                    backgroundColor: 0x666666,
                  })

                  return {
                    id: space.id + ':' + module.id,
                    label: runtime.i18n.t(module.name) + ' (' + module.id + ')',
                    tags,
                  }
                }),
            })
          })

          payload.rootNodes = nodes
        }
      })

      api.on.getInspectorState((payload) => {
        if (payload.app === app && payload.inspectorId === modulesInspectorId) {
          payload.state = {}

          const parts = payload.nodeId.split(':')

          const module = parts.length > 1 ? runtime.module.getModule(parts[1]) : undefined
          if (module) {
            payload.state.module = [
              { key: 'id', value: module.id },
              { key: 'name', value: runtime.i18n.t(module.name) },
              {
                key: 'description',
                value: module.description ? runtime.i18n.t(module.description) : undefined,
              },
              { key: 'icon', value: module.icon },
              { key: 'activeIcon', value: module.activeIcon },
              { key: 'path', value: module.path },
              { key: 'sort', value: module.sort },
              { key: 'hidden', value: !!module.hidden },
            ]

            const menus = runtime.module.getMenus((m) => m.module === module.id)
            payload.state.menus = [
              {
                key: 'menus',
                value: {
                  _custom: {
                    key: 'menus',
                    display: menus.length,
                    value: menus.map((menu) =>
                      Object.assign(menu, { label: runtime.i18n.t(menu.label) }),
                    ),
                  },
                },
              },
            ]
          }

          const space = runtime.space.list.value.find((s) => s.id === parts[0])
          if (space) {
            payload.state.space = [
              { key: 'id', value: space.id },
              { key: 'name', value: runtime.i18n.t(space.name) },
              { key: 'scope', value: space.scope },
              { key: 'icon', value: space.icon },
              { key: 'color', value: space.color },
            ]
          }
        }
      })
    },
  )
}
