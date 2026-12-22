<script setup lang="ts">
import type { SelectItems } from '~/components/ui/select/select.props'

const { t } = useI18n()

const pronounsOptions = computed<SelectItems>(() => [
  {
    value: 'ms',
    label: t('account.general.profile.basic.pronouns.options.ms'),
    icon: 'mingcute:female-line',
  },
  {
    value: 'mr',
    label: t('account.general.profile.basic.pronouns.options.mr'),
    icon: 'mingcute:male-line',
  },
])
</script>

<template>
  <SettingsSection
    :title="t('account.general.profile.name')"
    :description="t('account.general.profile.description')"
  >
    <Card :caption="t('account.general.profile.basic.name')">
      <Item
        :label="t('account.general.profile.basic.username.name')"
        :description="t('account.general.profile.basic.username.description')"
        underline
      >
        <UiInput
          :placeholder="t('account.general.profile.basic.username.placeholder')"
          class="min-w-50"
        />
      </Item>
      <Item
        :label="t('account.general.profile.basic.avatar.name')"
        :description="t('account.general.profile.basic.avatar.description')"
      >
        <UiInput
          :placeholder="t('account.general.profile.basic.avatar.placeholder')"
          class="min-w-50"
        />
      </Item>
      <Item
        :label="t('account.general.profile.basic.pronouns.name')"
        :description="t('account.general.profile.basic.pronouns.description')"
      >
        <UiSelect
          :placeholder="t('account.general.profile.basic.pronouns.placeholder')"
          :items="pronounsOptions"
          class="min-w-50"
        />
      </Item>
    </Card>
  </SettingsSection>
</template>

<route>
{
  "meta": {
    "layout": "with-sidebar"
  }
}
</route>
