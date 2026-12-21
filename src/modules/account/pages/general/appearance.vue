<script setup lang="ts">
import type { SelectItems } from '~/components/ui/select/select.props'
import { accentColors, neutralColors } from 'virtual:weme-ui-config'

const {
  appearance,
  setAppearance,
  accent,
  setAccent,
  neutral,
  setNeutral,
  radius,
  setRadius,
  scaling,
  setScaling,
} = useTheme()
const { locale, setLocale } = useLocale()
const { t, availableLocales } = useI18n()

const appearanceOptions = computed<SelectItems>(() => [
  {
    value: 'auto',
    label: t('account.general.appearance.theme.mode.options.auto'),
    icon: 'mingcute:computer-line',
  },
  {
    value: 'light',
    label: t('account.general.appearance.theme.mode.options.light'),
    icon: 'mingcute:sun-line',
  },
  {
    value: 'dark',
    label: t('account.general.appearance.theme.mode.options.dark'),
    icon: 'mingcute:moon-line',
  },
])

const localeOptions = computed<SelectItems>(() =>
  availableLocales.map((locale) => ({
    value: locale,
    label: t('lang.name', {}, { locale }),
    icon: t('lang.icon', {}, { locale }),
  })),
)

const radiusOptions = computed<SelectItems>(() => [
  { value: 'none', label: t('account.general.appearance.style.radius.options.none') },
  { value: 'xs', label: t('account.general.appearance.style.radius.options.xs') },
  { value: 'sm', label: t('account.general.appearance.style.radius.options.sm') },
  { value: 'md', label: t('account.general.appearance.style.radius.options.md') },
  { value: 'lg', label: t('account.general.appearance.style.radius.options.lg') },
  { value: 'full', label: t('account.general.appearance.style.radius.options.full') },
])

const scalingOptions = computed<SelectItems>(() => [
  { value: '90%', label: '90%' },
  { value: '95%', label: '95%' },
  { value: '100%', label: '100%' },
  { value: '105%', label: '105%' },
  { value: '110%', label: '110%' },
])
</script>

<template>
  <SettingsSection
    :title="t('account.general.appearance.name')"
    :description="t('account.general.appearance.description')"
  >
    <SettingsGroup :title="t('account.general.appearance.theme.name')">
      <SettingsItem
        icon="mingcute:contrast-line"
        :label="t('account.general.appearance.theme.mode.name')"
        :description="t('account.general.appearance.theme.mode.description')"
      >
        <UiSelect
          class="min-w-40"
          :model-value="appearance"
          :items="appearanceOptions"
          @change="(value) => setAppearance(value as ThemeModeValue)"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:palette-line"
        :label="t('account.general.appearance.theme.color.name')"
        :description="t('account.general.appearance.theme.color.description')"
      >
        <UiColorSwatchPicker
          size="sm"
          :model-value="accent"
          :colors="accentColors"
          @change="(value) => setAccent(value as ThemeAccentValue)"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:text-color-line"
        :label="t('account.general.appearance.theme.text.name')"
        :description="t('account.general.appearance.theme.text.description')"
      >
        <UiColorSwatchPicker
          size="sm"
          :model-value="neutral"
          :colors="neutralColors"
          @change="(value) => setNeutral(value as ThemeNeutralValue)"
        />
      </SettingsItem>
    </SettingsGroup>

    <SettingsGroup :title="t('account.general.appearance.style.name')">
      <SettingsItem
        icon="mingcute:border-radius-line"
        :label="t('account.general.appearance.style.radius.name')"
        :description="t('account.general.appearance.style.radius.description')"
      >
        <UiSelect
          class="min-w-40"
          :model-value="radius"
          :items="radiusOptions"
          @change="(value) => setRadius(value as ThemeRadiusValue)"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:aspect-ratio-line"
        :label="t('account.general.appearance.style.scaling.name')"
        :description="t('account.general.appearance.style.scaling.description')"
      >
        <UiSelect
          class="min-w-40"
          :model-value="scaling"
          :items="scalingOptions"
          @change="(value) => setScaling(value as ThemeScalingValue)"
        />
      </SettingsItem>
    </SettingsGroup>

    <SettingsGroup :title="t('account.general.appearance.locale.name')">
      <SettingsItem
        icon="mingcute:translate-2-line"
        :label="t('account.general.appearance.locale.language.name')"
        :description="t('account.general.appearance.locale.language.description')"
      >
        <UiSelect
          class="min-w-40"
          :model-value="locale"
          :items="localeOptions"
          @change="(value) => setLocale(value as LocaleValue)"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:time-line"
        :label="t('account.general.appearance.locale.timezone.name')"
        :description="t('account.general.appearance.locale.timezone.description')"
      >
        <span class="text-xs">待实现</span>
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:hours-line"
        :label="t('account.general.appearance.locale.date.name')"
        :description="t('account.general.appearance.locale.date.description')"
      >
        <span class="text-xs">待实现</span>
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:binary-line"
        :label="t('account.general.appearance.locale.number.name')"
        :description="t('account.general.appearance.locale.number.description')"
      >
        <span class="text-xs">待实现</span>
      </SettingsItem>
    </SettingsGroup>
  </SettingsSection>
</template>

<route>
{
  "meta": {
    "layout": "with-sidebar"
  }
}
</route>
