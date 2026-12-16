import type { MetaDescriptor } from './runtime/types'
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta extends Partial<MetaDescriptor> {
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
