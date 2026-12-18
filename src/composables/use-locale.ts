import { useLocalStorage } from '@vueuse/core'

/**
 * 支持的国际化语言
 *
 * @default 'zh'
 */
const SUPPORTED_LOCALES = ['en', 'zh']

export type LocaleValue = (typeof SUPPORTED_LOCALES)[number]

export interface LocaleContext {
  locale: LocaleValue
  timezone: string
}

export function useLocale() {
  const storage = useLocalStorage<LocaleContext>('weme-locale', {
    locale: 'zh',
    timezone: 'UTC',
  })

  const { locale } = useI18n()
  const timezone = computed<string>(() => storage.value.timezone)

  const stored = storage.value.locale
  if (SUPPORTED_LOCALES.includes(stored)) {
    locale.value = stored
  }

  function setLocale(value: LocaleValue) {
    if (!SUPPORTED_LOCALES.includes(value)) {
      return
    }

    locale.value = value
    storage.value.locale = value
  }

  function setTimezone(timezone: string) {
    storage.value.timezone = timezone
  }

  return {
    locale,
    timezone,
    setLocale,
    setTimezone,
  }
}
