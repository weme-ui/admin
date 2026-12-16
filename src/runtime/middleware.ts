import type { NavigationGuard, RouteLocationNormalized } from 'vue-router'
import type { RuntimeAPI, RuntimeAPIHandler } from './api'

interface MiddlewareHandler {
  (options: {
    to: RouteLocationNormalized
    from: RouteLocationNormalized
    api: RuntimeAPI
  }): ReturnType<NavigationGuard>
}

/**
 * 定义中间件
 *
 * @param handler 中间件处理函数
 * @returns 中间件处理函数
 */
export function defineMiddleware(handler: MiddlewareHandler): RuntimeAPIHandler {
  return (api) => {
    api.router.beforeEach((to, from) => {
      if (handler({ to, from, api }) === false) {
        return false
      }
    })
  }
}
