import { createVariants } from '~/utils/styles'

export const useAccountMenuStyle = createVariants({
  slots: {
    popover: 'min-w-70 p-unset',
    trigger: 'rounded-full data-[active]:ring-(2 accent)',
    user: 'flex gap-md p-lg select-none',
    profile: 'flex flex-col',
    username: 'flex-1 text-(sm highlighted) font-bold',
    userId: 'text-(xs muted)',
    group: 'flex flex-col gap-xs p-sm text-default select-none',
    item: 'group flex items-center px-md py-2.5 gap-2 text-xs rounded-lg transition-colors cursor-pointer hover:(text-highlighted bg-muted) active:bg-elevated',
    itemIcon: 'size-4 text-muted transition-colors group-hover:text-default',
    separator: 'b-b b-b-border h-px',
  },
})
