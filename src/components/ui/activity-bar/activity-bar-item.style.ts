import { createVariants } from '~/utils/styles'

export const useActivityBarItemStyle = createVariants({
  slots: {
    root: [
      'relative flex-(~ center) p-2 rounded-lg transition-colors text-subtle disabled:is-disabled',
      'aria-[current=true]:(text-activity-bar-active bg-activity-bar-active) hover:not-[[aria-current=true]]:text-activity-bar-active',
    ].join(' '),
    icon: 'size-4.5',
    chip: 'rounded-full bg-accent size-1.5',
  },
})

export type ActivityBarItemStyleSlots = (typeof useActivityBarItemStyle)['slots']
