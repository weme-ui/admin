import { createVariants } from '~/utils/styles'

export const useUserMenuStyle = createVariants({
  slots: {
    popover: 'min-w-70 p-unset bg-neutral-2',
    trigger: 'relative size-8 rounded-full data-[active]:ring-(2 accent)',
    user: 'flex gap-md p-lg select-none',
    profile: 'flex flex-col',
    username: 'flex-1 text-(sm highlighted) font-bold',
    userId: 'text-(xs muted)',
    group: 'flex flex-col gap-xs p-sm text-default select-none',
    item: 'group flex items-center px-3 py-2 gap-2 text-xs rounded-lg transition-colors cursor-pointer hover:(text-highlighted bg-muted) active:bg-elevated',
    itemIcon: 'size-4 text-muted transition-colors group-hover:text-default',
    itemLabel: 'flex-1',
    itemSuffix: 'text-(xs muted)',
    separator: 'b-b b-b-border h-px',
  },
})
