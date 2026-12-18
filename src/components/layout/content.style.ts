import { createVariants } from '~/utils/styles'

export const useLayoutContentStyle = createVariants({
  slots: {
    root: 'relative flex-(~ 1 col) py-2',
    header: 'flex-(~ y-center) h-10 px-4 gap-3 select-none',
    navigation: 'w-6',
    navigationIcon: 'size-4',
    breadcrumb: 'text-xs',
    breadcrumbIcon: 'size-4',
    extends: 'flex-(~ y-center) gap-2 ml-auto',
    content: 'h-[calc(100vh-56px)] px-5 py-2',
  },
})
