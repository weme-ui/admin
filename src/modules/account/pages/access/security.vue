<script setup lang="ts">
import { useToggle } from '@vueuse/core'
import ChangeEmail from '../../components/security/change-email.vue'
import ChangePassword from '../../components/security/change-password.vue'
import ChangePhoneNumber from '../../components/security/change-phone-number.vue'

const { t } = useI18n()

const showChangeEmail = ref(false)
const toggleShowChangeEmail = useToggle(showChangeEmail)

const showChangePhone = ref(false)
const toggleShowChangePhone = useToggle(showChangePhone)

const showChangePassword = ref(false)
const toggleShowChangePassword = useToggle(showChangePassword)
</script>

<template>
  <SettingsPage
    :title="t('account.access.security.name')"
    :description="t('account.access.security.description')"
  >
    <ContentCard
      :caption="t('account.access.security.methods.name')"
      :summary="t('account.access.security.methods.description')"
    >
      <ContentItem
        icon="mingcute:mail-line"
        :label="t('account.access.security.email.name')"
        :description="t('account.access.security.email.description')"
        :expand="showChangeEmail"
        underline
      >
        <UiButton
          :label="
            showChangeEmail
              ? t('common.actions.hide')
              : t('account.access.security.email.change.name')
          "
          :icon="showChangeEmail ? 'mingcute:eye-off-line' : 'mingcute:link-2-line'"
          variant="soft"
          size="sm"
          @click="toggleShowChangeEmail()"
        />

        <template #expand>
          <ChangeEmail />
        </template>
      </ContentItem>

      <ContentItem
        icon="mingcute:cellphone-line"
        :label="t('account.access.security.phone.name')"
        :description="t('account.access.security.phone.description')"
        :expand="showChangePhone"
        underline
      >
        <UiButton
          :label="
            showChangePhone
              ? t('common.actions.hide')
              : t('account.access.security.phone.change.name')
          "
          :icon="showChangePhone ? 'mingcute:eye-off-line' : 'mingcute:link-2-line'"
          variant="soft"
          size="sm"
          @click="toggleShowChangePhone()"
        />

        <template #expand>
          <ChangePhoneNumber />
        </template>
      </ContentItem>

      <ContentItem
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
      </ContentItem>

      <ContentItem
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
      </ContentItem>
    </ContentCard>
  </SettingsPage>
</template>

<route>
{
  "meta": {
    "layout": "with-sidebar"
  }
}
</route>
