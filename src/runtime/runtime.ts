import { getCurrentInstance } from 'vue'

/**
 * Use the runtime context
 *
 * @returns The runtime context
 * @throws If useRuntime is not used within a component
 * @throws If spaces are not available
 * @throws If modules are not available
 */
export function useRuntime() {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useRuntime must be used within a component')
  }

  const spaces = instance.appContext.config.globalProperties.$spaces
  if (!spaces) {
    throw new Error('Spaces are not available')
  }

  const modules = instance.appContext.config.globalProperties.$modules
  if (!modules) {
    throw new Error('Modules are not available')
  }

  return {
    spaces: spaces.list,
    modules: modules.list,
    menus: modules.menus,
    activeSpace: spaces.active,
    activeModule: modules.active,
    isActiveSpace: (spaceId: string) => spaces.isActive(spaceId),
    setActiveSpace: (spaceId: string | undefined) => spaces.setActive(spaceId),
    isActiveModule: (moduleId: string) => modules.isActive(moduleId),
    setActiveModule: (moduleId: string | undefined) => modules.setActive(moduleId),
  }
}
