import { createVariants } from '~/utils/styles'

export const useLayoutFrameStyle = createVariants({
  slots: {
    root: 'h-full flex',
    activitybar: 'py-2 items-center',
    activitybarHeader: 'size-10',
  },
})
