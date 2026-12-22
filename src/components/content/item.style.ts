import { createVariants } from '~/utils/styles'

export const useContentItemStyle = createVariants({
  slots: {
    root: 'relative flex flex-col px-4 gap-3',
    wrapper: 'flex items-center gap-4',
    icon: 'rounded-md bg-neutral-2',
    header: 'flex-(~ col 1) gap-1 select-none',
    label: 'text-(sm highlighted) font-medium',
    description: 'text-(xs muted)',
    actions: 'flex-(~ center)',
    expand: 'py-3 pl-11',
    separator: 'h-px bg-border',
  },

  variants: {
    linkable: {
      true: {
        root: 'transition-colors hover:bg-neutral-3/80 active:bg-neutral-3',
      },
    },
    underline: {
      true: {
        root: 'pt-3',
      },
      false: {
        root: 'py-3',
      },
    },
  },
})

export type ContentItemStyleSlots = (typeof useContentItemStyle)['slots']
