import type { ContentPageStyleSlots } from './page.style'

interface ContentPageBreakpoint {
  mobile?: string
  tablet?: string
  laptop?: string
  desktop?: string
}

export interface ContentPageProps {
  title?: string
  description?: string
  breakpoint?: ContentPageBreakpoint | boolean
  class?: any
  ui?: Partial<ContentPageStyleSlots>
}
