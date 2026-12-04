import type { ShallowRef } from 'vue'
import type { RuntimeStateHandler } from './state'
import type {
  Module,
  RuntimeCallback,
  RuntimeContext,
  RuntimeHooksInstance,
  UserModuleOptions,
} from './types'
import { computed } from 'vue'
import { useRuntimeState } from './state'

const DEFAULT_MODULE_ICON = 'mingcute:classify-3-line'
const DEFAULT_MODULE_ACTIVE_ICON = 'mingcute:classify-3-fill'

/**
 * The module manager
 */
export class ModuleManager {
  private hooks: RuntimeHooksInstance
  private stateHandler: RuntimeStateHandler
  private modulesRef: ShallowRef<Module[]>

  constructor(modulesRef: ShallowRef<Module[]>, hooks: RuntimeHooksInstance) {
    const { module } = useRuntimeState()

    this.hooks = hooks
    this.stateHandler = module
    this.modulesRef = modulesRef

    this.bindHooks()
  }

  /**
   * Get the state handler
   *
   * @returns The state handler
   */
  get state(): RuntimeStateHandler {
    return this.stateHandler
  }

  /**
   * Get the active module
   *
   * @returns The active module
   */
  get active() {
    return computed(() => this.state.value())
  }

  /**
   * Check if the module is active
   *
   * @param moduleId The module ID
   * @returns Whether the module is active
   */
  isActive(moduleId: string) {
    return this.state.isActive(moduleId)
  }

  /**
   * Set the active module
   *
   * @param moduleId The module ID
   */
  setActive(moduleId: string) {
    if (this.modulesRef.value.some((m) => m.id === moduleId)) {
      this.state.update(moduleId)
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
  getModules(fn?: (module: Module) => boolean): Readonly<Module[]> {
    const modules = this.modulesRef.value.filter((m) => !fn || fn(m))

    return modules.toSorted((a, b) => {
      const orderBySort = (a.sort || 0) - (b.sort || 0)
      if (orderBySort !== 0) return orderBySort

      const orderBySpace = a.space.localeCompare(b.space)
      if (orderBySpace !== 0) return orderBySpace

      return a.id.localeCompare(b.id)
    })
  }

  /**
   * Register a module
   *
   * @param options The user module options
   * @returns The registered module
   */
  async register(options: UserModuleOptions): Promise<Module> {
    if (this.modulesRef.value.some((m) => m.id === options.id)) {
      throw new Error(`Module ${options.id} already registered`)
    }

    const newModule: Module = {
      id: options.id,
      space: options.space || 'main',
      name: options.name,
      icon: options.icon || DEFAULT_MODULE_ICON,
      activeIcon:
        options.activeIcon || options.icon === DEFAULT_MODULE_ICON
          ? DEFAULT_MODULE_ACTIVE_ICON
          : options.icon,
      path: options.path || '',
      sort: options.sort || this.modulesRef.value.length + 1,
      hidden: options.hidden === undefined ? false : options.hidden,
    }

    return newModule
  }

  /**
   * Bind hooks
   */
  private bindHooks() {
    this.hooks.hook('module:ready', (module) => {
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
  const installers = import.meta.glob<RuntimeCallback>('~/modules/**/module.config.ts', {
    eager: true,
    import: 'default',
  })

  await Promise.all(Object.entries(installers).map(async ([, installer]) => installer(ctx)))
}

/**
 * Define a module
 *
 * @param options The user module options
 * @returns The user callback
 */
export function defineModule(options: UserModuleOptions): RuntimeCallback {
  if (!options.id || options.id.trim() === '') {
    throw new Error('Module ID is required')
  }
  if (!options.name || options.name.trim() === '') {
    throw new Error('Module name is required')
  }

  return (ctx) => {
    ctx.modules.register(options).then((module) => {
      ctx.hooks.callHook('module:register', module, options.menus, ctx)
    })
  }
}
