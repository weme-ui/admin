<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <SettingsSection
    :title="t('account.access.sessions.name')"
    :description="t('account.access.sessions.description')"
  >
    <Card
      :caption="t('account.access.sessions.web.name')"
      :summary="t('account.access.sessions.web.description')"
    >
      <Item
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
        underline
      >
        <UiChip :label="t('account.access.sessions.status.active')" variant="success" animate />
      </Item>

      <Item
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
        underline
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </Item>

      <Item
        icon="mingcute:computer-line"
        label="New Taipei City"
        description="211.20.18.216 (Chrome 123.0.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </Item>
    </Card>

    <Card
      :caption="t('account.access.sessions.wechat.name')"
      :summary="t('account.access.sessions.wechat.description')"
    >
      <Item
        icon="mingcute:wechat-line"
        label="New Taipei City"
        description="211.20.18.216 (Wechat Mini Program 1.0.0)"
        underline
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
      </Item>

      <Item
        icon="mingcute:wechat-miniprogram-line"
        label="New Taipei City"
        description="211.20.18.216 (Wechat Mini Program 1.0.0)"
      >
        <span class="text-(xs muted)">2026-12-18 10:00:00</span>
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
