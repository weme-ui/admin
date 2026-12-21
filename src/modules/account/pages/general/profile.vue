<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <SettingsSection
    :title="t('account.general.profile.name')"
    :description="t('account.general.profile.description')"
  >
  </SettingsSection>
</template>

<route>
{
  "meta": {
    "layout": "with-sidebar"
  }
}
</route>
