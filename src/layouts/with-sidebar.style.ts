import { createVariants } from '~/utils/styles'

export const useWithSidebarLayoutStyle = createVariants({
  slots: {
    root: 'relative flex-1',
    sidebarPanel: 'py-2',
    sidebarView: 'sidebar-view relative h-full b b-transparent/20 rounded-lg',
    contentPanel: 'flex flex-col gap-3',
    collapseButton:
      'flex flex-center b b-default bg-muted size-6 rounded-full z-raised transition-colors absolute cursor-pointer top-1/2 -translate-y-1/2 left-2 hover:(text-accent b-accent)',
    resizeHandle:
      'w-px bg-transparent transition-colors z-raised data-[state=hover]:(bg-linear-to-b from-border via-accent-6 to-border) data-[state=drag]:(bg-linear-to-b from-border via-accent to-border)',
  },

  variants: {
    collapsed: {
      true: {
        resizeHandle: 'data-[state=inactive]:bg-border',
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
