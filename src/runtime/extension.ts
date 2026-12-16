import type { RuntimeAPIHandler } from './api'

/**
 * 定义扩展
 *
 * @param handler 扩展处理函数
 * @returns 扩展处理函数
 */
export function defineExtension(handler: RuntimeAPIHandler): RuntimeAPIHandler {
  return (api) => {
    try {
      handler(api)
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error(error)
      }
    }
  }
}
