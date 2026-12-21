import { createVariants } from '~/utils/styles'

export const useSettingsItemStyle = createVariants({
  slots: {
    root: 'flex flex-y-center px-4 py-3',
    wrapper: 'flex items-center flex-1 gap-4',
    icon: 'rounded-md bg-neutral-2',
    header: 'flex flex-col flex-1 gap-1 select-none',
    label: 'text-(sm highlighted) font-medium',
    description: 'text-(xs muted)',
    content: 'flex-(~ center) pr-2',
  },

  variants: {
    linkable: {
      true: {
        root: 'transition-colors hover:bg-neutral-3/80 active:bg-neutral-3',
      },
    },
  },
})
