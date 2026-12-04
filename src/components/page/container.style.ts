import { createVariants } from '~/utils/styles'

export const usePageContainerStyle = createVariants({
  slots: {
    root: 'relative w-full flex flex-col py-2',
    header: 'flex items-center h-10 px-4 gap-3',
    breadcrumbs: 'text-sm',
    headerActions: 'flex items-center gap-2 ml-auto',
    content: 'h-[calc(100vh-56px)] px-4',
  },
})
