import type { RuntimeCallback, RuntimeContext } from './types'

/**
 * Define an extension
 *
 * @param handler - The extension handler
 * @returns The user callback
 */
export function defineExtension(handler: RuntimeCallback): RuntimeCallback {
  return (ctx) => {
    try {
      handler(ctx)
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error(error)
      }
    }
  }
}

/**
 * Load extensions
 *
 * @param ctx The runtime context
 */
export async function loadExtensions(ctx: RuntimeContext) {
  const extensions = import.meta.glob<RuntimeCallback>('~/extensions/**/install.ts', {
    eager: true,
    import: 'default',
  })

  await Promise.all(Object.entries(extensions).map(async ([, extension]) => extension(ctx)))
}
