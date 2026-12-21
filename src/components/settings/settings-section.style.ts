import { createVariants } from '~/utils/styles'

export const useSettingsSectionStyle = createVariants({
  slots: {
    root: 'mx-auto py-6 flex flex-col',
    header: 'relative flex flex-col gap-1 pb-4',
    title: 'text-(2xl highlighted) font-medium',
    description: 'text-(sm subtle)',
    actions: 'absolute right-0 bottom-3',
    content: 'flex flex-col gap-12 py-8',
  },

  variants: {
    breakpoint: {
      mobile: { root: 'w-full' },
      tablet: { root: 'w-xl' },
      laptop: { root: 'w-2xl' },
      desktop: { root: 'w-4xl' },
    },
  },
})
