<script setup lang="ts">
import ChangePassword from '~/modules/account/components/change-password.vue'

const { t } = useI18n()
</script>

<template>
  <SettingsSection
    :title="t('account.access.security.name')"
    :description="t('account.access.security.description')"
  >
    <SettingsGroup
      :title="t('account.access.security.methods.name')"
      :description="t('account.access.security.methods.description')"
    >
      <SettingsItem
        icon="mingcute:mail-line"
        :label="t('account.access.security.email.name')"
        :description="t('account.access.security.email.description')"
      >
        <UiButton
          :label="t('account.access.security.email.bind')"
          icon="mingcute:link-2-line"
          variant="soft"
          size="sm"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:cellphone-line"
        :label="t('account.access.security.phone.name')"
        :description="t('account.access.security.phone.description')"
      >
        <UiButton
          :label="t('account.access.security.phone.bind')"
          icon="mingcute:link-2-line"
          variant="soft"
          size="sm"
        />
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:lock-line"
        :label="t('account.access.security.password.name')"
        :description="t('account.access.security.password.description')"
      >
        <ChangePassword>
          <UiButton
            :label="t('account.access.security.password.change.name')"
            icon="mingcute:refresh-2-line"
            variant="soft"
            size="sm"
          />
        </ChangePassword>
      </SettingsItem>

      <SettingsSeparator />

      <SettingsItem
        icon="mingcute:scan-line"
        :label="t('account.access.security.wechat.name')"
        :description="t('account.access.security.wechat.description')"
      >
        <UiButton
          :label="t('account.access.security.wechat.bind')"
          icon="mingcute:wechat-line"
          variant="soft"
          size="sm"
        />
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
