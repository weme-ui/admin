import { createVariants } from '~/utils/styles'

export const useDefaultLayoutStyle = createVariants({
  slots: {
    root: 'h-full flex',
    activitybar: 'py-2 items-center',
    activitybarHeader: 'size-10',
  },
})
