import { createVariants } from '~/utils/styles'

export const useSplitterLayoutStyle = createVariants({
  slots: {
    root: 'relative',
    sidebarPanel: 'py-2',
    sidebarView: 'relative h-full b b-neutral-3 bg-neutral-2/80 rounded-lg',
    contentPanel: 'flex flex-col py-2 gap-3',
    collapseButton:
      'flex flex-center b b-default bg-muted size-6 rounded-full z-raised transition-colors absolute cursor-pointer top-1/2 -translate-y-1/2 left-2 hover:(text-accent b-accent)',
    resizeHandle:
      'w-px bg-transparent transition-colors z-raised data-[state=hover]:(bg-linear-to-b from-neutral-3 via-accent-6 to-neutral-3) data-[state=drag]:(bg-linear-to-b from-neutral-3 via-accent to-neutral-3)',
  },

  variants: {
    collapsed: {
      true: {
        resizeHandle: 'data-[state=inactive]:bg-neutral-3',
        sidebarPanel:
          'transition-[flex-grow] duration-200 ease-out overflow-hidden motion-reduce:transition-none',
        sidebarView: 'w-60',
      },
      false: {
        resizeHandle: 'my-3 -ml-px',
      },
    },
  },
})
