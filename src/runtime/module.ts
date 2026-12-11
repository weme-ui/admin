import type { ComputedRef, Ref, ShallowRef } from 'vue'
import type {
  MaybePromise,
  Module,
  ModuleMenu,
  RuntimeCallback,
  RuntimeContext,
  RuntimeHooksInstance,
  RuntimeState,
  UserModule,
} from './types'
import { useLocalStorage } from '@vueuse/core'
import { computed } from 'vue'
import { DEFAULT_RUNTIME_STATE, HOOKS, RUNTIME_STATE_KEY } from './constants'

const DEFAULT_MODULE_ICON = 'mingcute:classify-3-line'
const DEFAULT_MODULE_ACTIVE_ICON = 'mingcute:classify-3-fill'

const MODULE_SLOT_ORDER = {
  default: 1,
  bottom: 2,
}

type ModuleInstaller = RuntimeCallback & {
  id?: string
  sort?: number
}

/**
 * The module registry
 */
export class ModuleRegistry {
  private state: Ref<RuntimeState>
  private hooks: RuntimeHooksInstance
  private modulesRef: ShallowRef<Module[]>
  private menusRef: ShallowRef<ModuleMenu[]>

  constructor(
    modulesRef: ShallowRef<Module[]>,
    menusRef: ShallowRef<ModuleMenu[]>,
    hooks: RuntimeHooksInstance,
  ) {
    this.hooks = hooks
    this.modulesRef = modulesRef
    this.menusRef = menusRef
    this.state = useLocalStorage<RuntimeState>(RUNTIME_STATE_KEY, DEFAULT_RUNTIME_STATE)

    this.bindHooks()
  }

  /**
   * The module event listeners
   */
  get on() {
    return {
      ready: (
        handler: (module: Module, menus: ModuleMenu[], ctx: RuntimeContext) => MaybePromise<void>,
      ) => {
        this.hooks.hook(HOOKS.MODULE_READY, handler)
      },
      activate: (handler: (moduleId: string) => MaybePromise<void>) => {
        this.hooks.hook(HOOKS.MODULE_ACTIVATE, handler)
      },
    }
  }

  /**
   * Get the modules list
   *
   * @returns The modules list
   */
  get list(): Readonly<ComputedRef<Module[]>> {
    return computed(() =>
      this.getModules((m) => {
        if (m.hidden) return false
        return m.space === this.state.value.space
      }),
    )
  }

  /**
   * Get the menus list
   *
   * @returns The menus list
   */
  get menus(): Readonly<ComputedRef<ModuleMenu[]>> {
    return computed(() =>
      this.getMenus((m) => {
        if (m.hidden) return false
        return m.module === this.state.value.module
      }),
    )
  }

  /**
   * Get the active module
   *
   * @returns The active module
   */
  get active(): Readonly<ComputedRef<string>> {
    return computed(() => this.state.value.module)
  }

  /**
   * Check if the module is active
   *
   * @param moduleId The module ID
   * @returns Whether the module is active
   */
  isActive(moduleId: string) {
    return this.state.value.module === moduleId
  }

  /**
   * Set the active module
   *
   * @param moduleId The module ID
   */
  setActive(moduleId: string | undefined) {
    if (moduleId !== undefined && this.modulesRef.value.some((m) => m.id === moduleId)) {
      this.state.value.module = moduleId
      this.hooks.callHook('module:activate', moduleId)
    }
  }

  /**
   * Get a module by ID
   *
   * @param id The module ID
   * @returns The module
   */
  getModule(id: string): Readonly<Module> | undefined {
    return this.modulesRef.value.find((m) => m.id === id)
  }

  /**
   * Get the modules
   *
   * @param fn The filter function
   * @returns The modules
   */
  getModules(fn?: (module: Module) => boolean): Module[] {
    const modules = this.modulesRef.value.filter((m) => !fn || fn(m))

    return modules.toSorted((a, b) => {
      if (b.hidden) return -1

      const orderBySlot = MODULE_SLOT_ORDER[a.slot] - MODULE_SLOT_ORDER[b.slot]
      if (orderBySlot !== 0) return orderBySlot

      const orderBySort = (a.sort || 0) - (b.sort || 0)
      if (orderBySort !== 0) return orderBySort

      const orderBySpace = a.space.localeCompare(b.space)
      if (orderBySpace !== 0) return orderBySpace

      return a.id.localeCompare(b.id)
    })
  }

  /**
   * Get a menu by id
   *
   * @param id The menu id
   * @returns The menu
   */
  getMenu(id: string): Readonly<ModuleMenu> | undefined {
    return this.menusRef.value.find((m) => m.id === id)
  }

  /**
   * Get the menus by module id
   *
   * @param fn The filter function
   * @returns The menus
   */
  getMenus(fn?: (menu: ModuleMenu) => boolean): ModuleMenu[] {
    return this.menusRef.value
      .filter((m) => !fn || fn(m))
      .toSorted((a, b) => (a.sort || 0) - (b.sort || 0))
  }

  /**
   * Register a module
   *
   * @param options The user module options
   * @returns The registered module
   */
  async register(options: UserModule): Promise<Module> {
    if (this.modulesRef.value.some((m) => m.id === options.id)) {
      throw new Error(`Module ${options.id} already registered`)
    }

    const newModule: Module = {
      id: options.id,
      space: options.space ?? 'main',
      slot: options.slot ?? 'default',
      name: options.name,
      description: options.description,
      icon: options.icon ?? DEFAULT_MODULE_ICON,
      activeIcon:
        options.activeIcon ??
        (options.icon === DEFAULT_MODULE_ICON ? DEFAULT_MODULE_ACTIVE_ICON : options.icon),
      path: options.path ?? '',
      sort: options.sort ?? this.modulesRef.value.length + 1,
      hidden: options.hidden ?? false,
    }

    return newModule
  }

  /**
   * Bind hooks
   */
  private bindHooks() {
    this.hooks.hook(HOOKS.MODULE_READY, (module) => {
      if (!this.modulesRef.value.some((m) => m.id === module.id)) {
        this.modulesRef.value.push(module)
      }
    })
  }
}

/**
 * Load modules
 *
 * @param ctx The runtime context
 */
export async function loadModules(ctx: RuntimeContext) {
  const installers = import.meta.glob<ModuleInstaller>('~/modules/**/module.config.ts', {
    eager: true,
    import: 'default',
  })

  const sorted = Object.values(installers).toSorted((a, b) => (a.sort || 0) - (b.sort || 0))

  for (const installer of sorted) {
    installer(ctx)
  }
}

/**
 * Define a module
 *
 * @param options The user module options
 * @returns The user callback
 */
export function defineModule(options: UserModule): ModuleInstaller {
  if (!options.id || options.id.trim() === '') {
    throw new Error('Module ID is required')
  }
  if (!options.name || options.name.trim() === '') {
    throw new Error('Module name is required')
  }

  const installer: ModuleInstaller = (ctx) => {
    ctx.modules.register(options).then((module) => {
      // TODO: Add setup hook parameters
      options.setup?.()

      ctx.hooks.callHook(HOOKS.MODULE_REGISTER, module, options.menus, options.settings, ctx)
    })
  }

  installer.id = options.id
  installer.sort = options.sort

  return installer
}
