import type { ContentCardStyleSlots } from './card.style'

export interface ContentCardProps {
  caption?: string
  summary?: string
  title?: string
  description?: string
  class?: any
  ui?: Partial<ContentCardStyleSlots>
}
