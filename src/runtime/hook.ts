import type { MaybePromise } from './types'

type HookNames<T> = keyof T & string
type HookHandler = (...args: any) => MaybePromise<void>
type HookInferHandler<T, NameT extends keyof T> = T[NameT] extends HookHandler ? T[NameT] : never

export class Hook<
  HooksT extends Record<string, any> = Record<string, HookHandler>,
  HookNameT extends HookNames<HooksT> = HookNames<HooksT>,
> {
  protected hooks: { [key: string]: HookHandler[] | undefined } = {}

  constructor() {
    this.hooks = {}
  }

  hook<NameT extends HookNameT>(name: NameT, fn: HookInferHandler<HooksT, NameT>): () => void {
    if (!name || typeof fn !== 'function') {
      return () => {}
    }

    this.hooks[name] = this.hooks[name] ?? []
    this.hooks[name].push(fn)

    return () => {
      if (fn) {
        this.removeHook(name, fn)
        // @ts-expect-error - free memory
        fn = undefined
      }
    }
  }

  removeHook<NameT extends HookNameT>(name: NameT, fn: HookInferHandler<HooksT, NameT>): void {
    const hooks = this.hooks[name]

    if (hooks) {
      const index = hooks.indexOf(fn)
      if (index !== -1) {
        hooks.splice(index, 1)
      }

      if (hooks.length === 0) {
        this.hooks[name] = undefined
      }
    }
  }

  callHook<NameT extends HookNameT>(
    name: NameT,
    ...args: Parameters<HookInferHandler<HooksT, NameT>>
  ): Promise<any> | void {
    const hooks = this.hooks[name]
    if (!hooks || hooks.length === 0) {
      return
    }

    for (const hook of hooks) {
      try {
        const result = hook(...args)
        if (result && typeof (result as any).then === 'function') {
          return Promise.resolve(result)
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
  }
}
