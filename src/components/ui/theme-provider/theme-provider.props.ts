import type {
  ThemeAccentValue,
  ThemeModeValue,
  ThemeNeutralValue,
  ThemeRadiusValue,
  ThemeScalingValue,
  ThemeValue,
} from '~/composables/use-theme'

export interface ThemeProviderProps {
  name?: ThemeValue
  appearance?: ThemeModeValue
  radius?: ThemeRadiusValue
  scaling?: ThemeScalingValue
  accent?: ThemeAccentValue
  neutral?: ThemeNeutralValue
}
