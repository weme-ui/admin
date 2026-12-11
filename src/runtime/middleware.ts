import type { NavigationGuard, RouteLocationNormalized } from 'vue-router'
import type { RuntimeCallback, RuntimeContext } from './types'

interface MiddlewareHandler {
  (options: {
    to: RouteLocationNormalized
    from: RouteLocationNormalized
    ctx: RuntimeContext
  }): ReturnType<NavigationGuard>
}
/**
 * Define a middleware
 *
 * @param handler - The middleware handler
 * @returns The user callback
 */
export function defineMiddleware(handler: MiddlewareHandler): RuntimeCallback {
  return (ctx) => {
    ctx.router.beforeEach((to, from) => {
      if (handler({ to, from, ctx }) === false) {
        return false
      }
    })
  }
}

/**
 * Load middlewares
 *
 * @param ctx The runtime context
 */
export async function loadMiddlewares(ctx: RuntimeContext) {
  const middlewares = import.meta.glob<RuntimeCallback>('~/middlewares/**/*.ts', {
    eager: true,
    import: 'default',
  })

  await Promise.all(Object.entries(middlewares).map(async ([, middleware]) => middleware(ctx)))
}
