import 'vue-router'

declare module 'vue-router' {
  import type { ModuleMeta } from './runtime/types'

  interface RouteMeta extends Partial<ModuleMeta> {
    isLayout?: boolean
  }
}

declare global {
  interface ImportMetaEnv {
    VITE_APP_NAME: string
    VITE_APP_STATE: string
    VITE_APP_URL: string
    VITE_APP_PORT: number
  }
}
