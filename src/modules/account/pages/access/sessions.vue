<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <SettingsSection
    :title="t('account.access.sessions.name')"
    :description="t('account.access.sessions.description')"
  >
    <SettingsGroup
      :title="t('account.access.sessions.web.name')"
      :description="t('account.access.sessions.web.description')"
    >
      <SettingsItem
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
      >
        <UiChip :label="t('account.access.sessions.status.active')" variant="success" animate />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </SettingsItem>
    </SettingsGroup>

    <SettingsGroup
      :title="t('account.access.sessions.wechat.name')"
      :description="t('account.access.sessions.wechat.description')"
    >
      <SettingsItem
        icon="mingcute:wechat-line"
        label="New Taipei City"
        description="211.20.18.216 (Wechat Mini Program 1.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:wechat-miniprogram-line"
        label="New Taipei City"
        description="211.20.18.216 (Wechat Mini Program 1.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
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
