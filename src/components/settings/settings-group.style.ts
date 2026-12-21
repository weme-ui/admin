import { createVariants } from '~/utils/styles'

export const useSettingsGroupStyle = createVariants({
  slots: {
    root: 'flex flex-col gap-3 my-6',
    header: 'flex flex-col gap-1',
    title: 'text-sm font-medium',
    description: 'text-(xs muted)',
    actions: 'absolute right-0 bottom-3',
    content: 'rounded-lg bg-neutral-2 gradient-border',
  },
})
