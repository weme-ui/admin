import type { CardStyleSlots } from './card.style'

export interface CardProps {
  caption?: string
  summary?: string
  title?: string
  description?: string
  class?: any
  ui?: Partial<CardStyleSlots>
}
