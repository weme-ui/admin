import { createVariants } from '~/utils/styles'

export const useGlobalWorkspaceSwitchStyle = createVariants({
  slots: {
    trigger:
      'relative flex flex-center size-7 rounded-3xl text-white-12 bg-$space-color b-transparent transition-[colors,shadow] hover:(ring-3 ring-$space-color/50) data-[active]:(ring-3 ring-$space-color/50)',
    triggerIcon: 'size-4',
    content: 'flex flex-col w-80 p-md ring-neutral-3 select-none',
    list: 'flex flex-col gap-xs grow',
    item: 'group w-full flex items-center gap-md p-md pr-sm rounded-lg text-xs text-nowrap b b-transparent transition-colors hover:(bg-muted/60 text-highlighted b-neutral-3)',
    itemIcon:
      'flex flex-center size-7 text-$space-color rounded-xl transition-colors bg-linear-to-br from-muted to-muted/50 [&_svg]:size-4 group-hover:(from-elevated to-elevated/50)',
    indicator: 'text-accent ml-auto size-3 mr-sm',
    drag: 'size-4 text-muted transition-colors group-hover:text-highlighted',
    footer: 'flex justify-between pt-md',
  },
})

export type GlobalWorkspaceSwitchStyleSlots = (typeof useGlobalWorkspaceSwitchStyle)['slots']
