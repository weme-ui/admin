import type { ComputedRef, InjectionKey } from 'vue'

export type LayoutContentBreakpoint = 'mobile' | 'tablet' | 'laptop' | 'desktop'

export const LayoutContentBreakpointInjectionKey: InjectionKey<
  ComputedRef<LayoutContentBreakpoint>
> = Symbol('weme.layout.content.breakpoint')

export function useLayoutContent() {
  const breakpoint = inject(
    LayoutContentBreakpointInjectionKey,
    computed(() => 'desktop'),
  )

  return {
    breakpoint,
  }
}
