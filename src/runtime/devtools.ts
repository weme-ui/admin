import type { App } from 'vue'
import type { RuntimeContext } from './types'
import { setupDevtoolsPlugin } from '@vue/devtools-api'
import packageJson from '../../package.json' with { type: 'json' }

const PLUGIN_ID = 'weme-ui-admin'
const PLUGIN_NAME = 'Weme UI Admin (Devtools)'
const PLUGIN_LOGO =
  'https://raw.githubusercontent.com/moujinet/assets/refs/heads/main/weme-ui/svg/circle-48.svg'

export function registerDevToolsPlugin(app: App, ctx: RuntimeContext) {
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

      api.addInspector({
        id: modulesInspectorId,
        label: PLUGIN_NAME,
        treeFilterPlaceholder: 'Search modules',
      })

      api.on.getInspectorTree((payload) => {
        if (payload.app === app && payload.inspectorId === modulesInspectorId) {
          payload.rootNodes = ctx.modules
            .getModules((m) => (payload.filter ? m.id.includes(payload.filter) : true))
            .map((module) => ({
              id: module.id,
              label: module.name,
            }))
        }
      })

      api.on.getInspectorState((payload) => {
        if (payload.app === app && payload.inspectorId === modulesInspectorId) {
          payload.state = {
            [payload.nodeId]: [
              {
                key: payload.nodeId,
                value: '',
              },
            ],
          }
        }
      })
    },
  )
}
