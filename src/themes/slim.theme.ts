import { defineTheme } from '@weme-ui/utilities'

export default defineTheme({
  name: 'default',
  radius: 'xs',
  aliases: {
    accent: 'puerto',
  },
  tokens: {
    border: {
      base: 'neutral.3',
      elevated: 'neutral.4',
      inverted: 'neutral.10',
    },
  },
})
