import type { SpaceRegistry, ModuleRegistry } from './runtime/types'

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<object, object, any>
  export default component
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $spaces: SpaceRegistry
    $modules: ModuleRegistry
  }
}
