import { createVariants } from '~/utils/styles'

export const useContentCardStyle = createVariants({
  slots: {
    root: 'flex flex-col gap-3',
    overview: 'flex items-center',
    intro: 'flex-1 flex flex-col gap-1',
    caption: 'text-sm font-medium',
    summary: 'text-(xs muted)',
    actions: '',
    container: 'gradient-border rounded-lg overflow-hidden',
    header: 'flex flex-col px-4 py-3',
    title: 'text-sm font-medium',
    description: 'text-(xs muted)',
  },
})

export type ContentCardStyleSlots = (typeof useContentCardStyle)['slots']
