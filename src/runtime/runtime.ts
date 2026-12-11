import { getCurrentInstance } from 'vue'
import { ModuleMenu } from './types'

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
    /**
     * Get all available spaces
     */
    spaces: spaces.list,
    /**
     * Get all available modules list with the current space
     */
    modules: modules.list,
    /**
     * Get all available menus list with the current module
     */
    menus: modules.menus,
    /**
     * Get the active space
     */
    activeSpace: spaces.active,
    /**
     * Get the active module
     */
    activeModule: modules.active,
    /**
     * Check if the space is active
     *
     * @param spaceId The space ID
     * @returns Whether the space is active
     */
    isActiveSpace: (spaceId: string) => spaces.isActive(spaceId),
    /**
     * Set the active space
     *
     * @param spaceId The space ID
     * @returns Whether the space is active
     */
    setActiveSpace: (spaceId: string | undefined) => spaces.setActive(spaceId),
    /**
     * Check if the module is active
     *
     * @param moduleId The module ID
     * @returns Whether the module is active
     */
    isActiveModule: (moduleId: string) => modules.isActive(moduleId),
    /**
     * Set the active module
     *
     * @param moduleId The module ID
     * @returns Whether the module is active
     */
    setActiveModule: (moduleId: string | undefined) => modules.setActive(moduleId),
    /**
     * Get the module by ID
     *
     * @param moduleId The module ID
     * @returns The module
     */
    getModule: (moduleId: string) => modules.getModule(moduleId),
    /**
     * Get the menu by ID
     *
     * @param menuId The menu ID
     * @returns The menu
     */
    getMenu: (menuId: string) => modules.getMenu(menuId),
    /**
     * Get the menus by filter function
     *
     * @param fn The filter function
     * @returns The menus
     */
    getMenus: (fn: (menu: ModuleMenu) => boolean) => modules.getMenus(fn),
  }
}
