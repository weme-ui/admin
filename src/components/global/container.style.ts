import { createVariants } from '~/utils/styles'

export const useGlobalContainerStyle = createVariants({
  slots: {
    root: 'relative flex-1 flex flex-col py-2',
    header: 'flex items-center h-10 px-4 gap-3 select-none',
    title: 'flex items-center text-(base highlighted) font-medium',
    breadcrumbs: 'text-sm',
    breadcrumbIcon: 'size-4',
    headerActions: 'flex items-center gap-2 ml-auto',
    content: 'h-[calc(100vh-56px)] px-4',
  },
})
