<script setup lang="ts">
import { useToggle } from '@vueuse/core'
import ChangePassword from '../../components/security/change-password.vue'

const { t } = useI18n()

const showChangePassword = ref(false)
const toggleShowChangePassword = useToggle(showChangePassword)
</script>

<template>
  <SettingsSection
    :title="t('account.access.security.name')"
    :description="t('account.access.security.description')"
  >
    <Card
      :caption="t('account.access.security.methods.name')"
      :summary="t('account.access.security.methods.description')"
    >
      <Item
        icon="mingcute:mail-line"
        :label="t('account.access.security.email.name')"
        :description="t('account.access.security.email.description')"
        underline
      >
        <UiButton
          :label="t('account.access.security.email.bind')"
          icon="mingcute:link-2-line"
          variant="soft"
          size="sm"
        />
      </Item>

      <Item
        icon="mingcute:cellphone-line"
        :label="t('account.access.security.phone.name')"
        :description="t('account.access.security.phone.description')"
        underline
      >
        <UiButton
          :label="t('account.access.security.phone.bind')"
          icon="mingcute:link-2-line"
          variant="soft"
          size="sm"
        />
      </Item>

      <Item
        icon="mingcute:lock-line"
        :label="t('account.access.security.password.name')"
        :description="t('account.access.security.password.description')"
        :expand="showChangePassword"
        underline
      >
        <UiButton
          :label="
            showChangePassword
              ? t('common.actions.hide')
              : t('account.access.security.password.change.name')
          "
          :icon="showChangePassword ? 'mingcute:eye-off-line' : 'mingcute:refresh-2-line'"
          variant="soft"
          size="sm"
          @click="toggleShowChangePassword()"
        />

        <template #expand>
          <ChangePassword />
        </template>
      </Item>

      <Item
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
