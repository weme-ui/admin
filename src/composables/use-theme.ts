import type { ThemeRadius, ThemeScaling } from '@weme-ui/utilities'
import { useLocalStorage } from '@vueuse/core'
import { isRawColor } from '@weme-ui/utilities'

export type ThemeValue = 'default' | string
export type ThemeModeValue = 'auto' | 'light' | 'dark'
export type ThemeRadiusValue = 'default' | ThemeRadius
export type ThemeScalingValue = 'default' | ThemeScaling
export type ThemeAccentValue = 'default' | (string & {})
export type ThemeNeutralValue = 'default' | (string & {})

export interface ThemeContext {
  theme: ThemeValue
  radius: ThemeRadiusValue
  scaling: ThemeScalingValue
  accent: ThemeAccentValue
  neutral: ThemeNeutralValue
}

interface UseThemeReturn {
  theme: Readonly<ComputedRef<ThemeValue>>
  radius: Readonly<ComputedRef<ThemeRadiusValue>>
  scaling: Readonly<ComputedRef<ThemeScalingValue>>
  accent: Readonly<ComputedRef<ThemeAccentValue>>
  neutral: Readonly<ComputedRef<ThemeNeutralValue>>
  appearance: Readonly<ComputedRef<ThemeModeValue>>

  setTheme: (value: ThemeValue) => void
  setRadius: (value: ThemeRadiusValue) => void
  setScaling: (value: ThemeScalingValue) => void
  setAccent: (value: ThemeAccentValue) => void
  setNeutral: (value: ThemeNeutralValue) => void
  setAppearance: (value: ThemeModeValue) => void

  getThemeColor: (color: string) => string | undefined
}

const DEFAULT_CONTEXT: ThemeContext = {
  theme: 'default',
  radius: 'default',
  scaling: 'default',
  accent: 'default',
  neutral: 'default',
}
const DEFAULT_APPEARANCE: ThemeModeValue = 'auto'

export function useTheme(): UseThemeReturn {
  const themePreferences = useLocalStorage<ThemeContext>('weme-theme-preferences', DEFAULT_CONTEXT)
  const themeAppearance = useLocalStorage<ThemeModeValue>(
    'weme-theme-appearance',
    DEFAULT_APPEARANCE,
  )

  const theme = computed<ThemeValue>(() => themePreferences.value.theme)
  const radius = computed<ThemeRadiusValue>(() => themePreferences.value.radius)
  const scaling = computed<ThemeScalingValue>(() => themePreferences.value.scaling)
  const accent = computed<ThemeAccentValue>(() => themePreferences.value.accent)
  const neutral = computed<ThemeNeutralValue>(() => themePreferences.value.neutral)
  const appearance = computed<ThemeModeValue>(() => themeAppearance.value)

  const getThemeColor = (color: string) => {
    if (color === 'default') {
      return undefined
    }

    return isRawColor(color) ? color : `var(--${color}-9)`
  }

  function setTheme(value: ThemeValue) {
    if (theme.value !== value) {
      themePreferences.value.theme = value
    }
  }

  function setRadius(value: ThemeRadiusValue) {
    if (radius.value !== value) {
      themePreferences.value.radius = value
    }
  }

  function setScaling(value: ThemeScalingValue) {
    if (scaling.value !== value) {
      themePreferences.value.scaling = value
    }
  }

  function setAccent(value: ThemeAccentValue) {
    if (accent.value !== value) {
      themePreferences.value.accent = value
    }
  }

  function setNeutral(value: ThemeNeutralValue) {
    if (neutral.value !== value) {
      themePreferences.value.neutral = value
    }
  }

  function setAppearance(value: ThemeModeValue) {
    if (appearance.value !== value) {
      themeAppearance.value = value
    }
  }

  return {
    theme,
    radius,
    scaling,
    accent,
    neutral,
    appearance,
    setTheme,
    setRadius,
    setScaling,
    setAccent,
    setNeutral,
    setAppearance,
    getThemeColor,
  }
}
