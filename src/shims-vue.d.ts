import type {
  RuntimeHooksInstance,
  MetaManager,
  ModuleManager,
  SpaceManager,
  MenuManager,
} from './runtime/types'

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<object, object, any>
  export default component
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $hooks: RuntimeHooksInstance
    $spaces: SpaceManager
    $modules: ModuleManager
    $menus: MenuManager
    $meta: MetaManager
  }
}
