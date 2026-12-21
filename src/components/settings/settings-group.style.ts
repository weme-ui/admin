import { createVariants } from '~/utils/styles'

export const useSettingsGroupStyle = createVariants({
  slots: {
    root: 'flex flex-col gap-3 my-6',
    header: 'flex items-center relative',
    headerContent: 'flex flex-1 flex-col gap-1',
    title: 'text-sm font-medium',
    description: 'text-(xs muted)',
    actions: 'flex-1',
    content: 'rounded-lg bg-neutral-2 gradient-border',
  },
})
