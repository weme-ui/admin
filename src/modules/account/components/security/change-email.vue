<script lang="ts" setup>
import type { ToastData } from '~/components/ui/toast/toast.props'
import { useToastManager } from 'reka-ui'
import * as v from 'valibot'

const { t } = useI18n()

const schema = v.object({
  email: v.pipe(
    v.string(),
    v.nonEmpty(t('account.access.security.email.change.address.required')),
    v.email(t('account.access.security.email.change.address.invalid')),
  ),
  code: v.pipe(
    v.array(
      v.pipe(v.string(), v.nonEmpty(t('account.access.security.email.change.code.required'))),
    ),
    v.length(6, t('account.access.security.email.change.code.invalid')),
  ),
})

const defaultValues = {
  email: '',
  code: [] as string[],
}

const sendingCode = ref(false)
const sendCodeTimeout = ref<string>('')
const toast = useToastManager<ToastData>()

function onSubmit(values: typeof defaultValues) {
  console.log(values)
}

function onSendCode() {
  if (sendingCode.value) return

  sendingCode.value = true

  toast.add({
    title: t('account.access.security.email.change.sendCode.name'),
    description: t('account.access.security.email.change.sendCode.success'),
    status: 'success',
  })

  // 倒计时60秒
  sendCodeTimeout.value = '60'
  setInterval(() => {
    sendCodeTimeout.value = String(Number(sendCodeTimeout.value) - 1)
  }, 1000)
}

watch(sendCodeTimeout, (value) => {
  if (value === '0') {
    sendCodeTimeout.value = ''
    sendingCode.value = false
  }
})
</script>

<template>
  <UiForm
    id="change-password-form"
    :schema="schema"
    :default-values="defaultValues"
    @form-submit="onSubmit"
  >
    <UiFormField
      v-slot="{ field }"
      name="email"
      :label="t('account.access.security.email.change.address.name')"
      required
    >
      <UiInput
        :placeholder="t('account.access.security.email.change.address.name')"
        :model-value="field.state.value"
        :disabled="sendingCode"
        prefix-icon="mingcute:mail-line"
        class="w-3/5"
        @blur="field.api.handleBlur"
        @update:model-value="field.api.handleChange"
      >
        <template #suffix>
          <UiButton
            v-if="field.state.value !== ''"
            variant="ghost"
            size="sm"
            :label="
              sendingCode
                ? t('account.access.security.email.change.sendCode.countdown', {
                    countdown: sendCodeTimeout,
                  })
                : t('account.access.security.email.change.sendCode.name')
            "
            :disabled="sendingCode"
            @click="onSendCode"
          />
        </template>
      </UiInput>
    </UiFormField>

    <UiFormField
      v-slot="{ field }"
      name="code"
      :label="t('account.access.security.email.change.code.name')"
      required
    >
      <UiPinInput
        :model-value="field.state.value"
        :length="6"
        @blur="field.api.handleBlur"
        @update:model-value="field.api.handleChange"
      />
    </UiFormField>

    <div class="pt-2">
      <UiButton
        type="submit"
        variant="outline"
        :label="t('account.access.security.email.change.name')"
        class="px-xl"
      />
    </div>
  </UiForm>
</template>
