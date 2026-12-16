import type { RuntimeAPIHandler, RuntimeAPI } from './api'

export type ModuleInstaller = RuntimeAPIHandler & {
  sort?: number
}

/**
 * 加载模块
 *
 * @param api 运行时 API
 */
export async function loadModules(api: RuntimeAPI) {
  const installers = import.meta.glob<ModuleInstaller>('~/modules/**/module.config.ts', {
    eager: true,
    import: 'default',
  })

  const sorted = Object.values(installers).toSorted((a, b) => (a.sort || 0) - (b.sort || 0))

  for (const installer of sorted) {
    installer(api)
  }
}

/**
 * 加载扩展
 *
 * @param api 运行时 API
 */
export async function loadExtensions(api: RuntimeAPI) {
  const extensions = import.meta.glob<RuntimeAPIHandler>('~/extensions/**/install.ts', {
    eager: true,
    import: 'default',
  })

  for (const extension of Object.values(extensions)) {
    extension(api)
  }
}

/**
 * 加载中间件
 *
 * @param api 运行时 API
 */
export async function loadMiddlewares(api: RuntimeAPI) {
  const middlewares = import.meta.glob<RuntimeAPIHandler>('~/middlewares/**/*.ts', {
    eager: true,
    import: 'default',
  })

  for (const middleware of Object.values(middlewares)) {
    middleware(api)
  }
}
