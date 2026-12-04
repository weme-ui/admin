import { useLocalStorage } from '@vueuse/core'

export interface RuntimeStateHandler {
  isActive: (id: string) => boolean
  value: () => string
  update: (id: string) => void
}

interface RuntimeStateContext {
  space: string
  module: string
  menu: string
}

/**
 * The runtime state.
 *
 * @returns The runtime state.
 */
export function useRuntimeState() {
  const state = useLocalStorage<RuntimeStateContext>('weme-state', {
    space: 'main',
    module: '',
    menu: '',
  })

  /**
   * The space state.
   */
  const space: RuntimeStateHandler = {
    /**
     * Check if a space is active.
     *
     * @param spaceId - The ID of the space to check.
     * @returns Whether the space is active.
     */
    isActive: (spaceId: string) => state.value.space === spaceId,
    /**
     * Get the value of the active space.
     *
     * @returns The ID of the active space.
     */
    value: () => state.value.space,
    /**
     * Update the active space.
     *
     * @param spaceId - The ID of the space to update.
     */
    update: (spaceId: string) => {
      if (state.value.space !== spaceId) {
        state.value.space = spaceId
      }
    },
  }

  /**
   * The module state.
   */
  const module: RuntimeStateHandler = {
    /**
     * Check if a module is active.
     *
     * @param moduleId - The ID of the module to check.
     * @returns Whether the module is active.
     */
    isActive: (moduleId: string) => state.value.module === moduleId,
    /**
     * Get the value of the active module.
     *
     * @returns The ID of the active module.
     */
    value: () => state.value.module,
    /**
     * Update the active module.
     *
     * @param moduleId - The ID of the module to update.
     */
    update: (moduleId: string) => {
      if (state.value.module !== moduleId) {
        state.value.module = moduleId
      }
    },
  }

  /**
   * The menu state.
   */
  const menu: RuntimeStateHandler = {
    /**
     * Check if a menu is active.
     *
     * @param menuId - The ID of the menu to check.
     * @returns Whether the menu is active.
     */
    isActive: (menuId: string) => state.value.menu === menuId,
    /**
     * Get the value of the active menu.
     *
     * @returns The ID of the active menu.
     */
    value: () => state.value.menu,
    /**
     * Update the active menu.
     *
     * @param menuId - The ID of the menu to update.
     */
    update: (menuId: string) => {
      if (state.value.menu !== menuId) {
        state.value.menu = menuId
      }
    },
  }

  return {
    space,
    module,
    menu,
  }
}
