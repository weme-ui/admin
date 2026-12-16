export type { RuntimeAPIHandler, RuntimeAPI, RuntimeAPIHooks, RuntimeAPIListener } from './api'
export type { SpaceScope, SpaceDescriptor, SpaceRegistry, SpaceRegisterOptions } from './space'
export type {
  MenuType,
  MenuDescriptor,
  ModuleMenuOptions,
  ModuleSettingsOptions,
  MetaDescriptor,
} from './menu'
export type {
  ModuleActivityPosition,
  ModuleDescriptor,
  ModuleRegistry,
  RegisterModuleOptions,
} from './module'

export type MaybePromise<T> = T | Promise<T>
export type Prettify<T> = { [K in keyof T]: T[K] } & {}
