<script lang="ts" setup>
import type { ChangePasswordProps } from './change-password.props'
import * as v from 'valibot'
import { useChangePasswordStyle } from './change-password.style'

const props = defineProps<ChangePasswordProps>()
const ui = useChangePasswordStyle()

const { t } = useI18n()

const schema = v.object({
  oldPassword: v.pipe(
    v.string(),
    v.nonEmpty(t('account.access.security.password.change.oldPassword.required')),
  ),
  newPassword: v.config(
    v.pipe(
      v.string(),
      v.nonEmpty(t('account.access.security.password.change.newPassword.required')),
      v.minLength(8, t('account.access.security.password.change.newPassword.minLength')),
    ),
    { abortPipeEarly: true },
  ),
})

const defaultValues = {
  oldPassword: '',
  newPassword: '',
}

function onSubmit(values: typeof defaultValues) {
  console.log(values)
}
</script>

<template>
  <UiModal
    icon="mingcute:lock-line"
    size="sm"
    :class="ui.root()"
    :title="$t('account.access.security.password.change.name')"
  >
    <slot />

    <template #content>
      <UiForm
        id="change-password-form"
        :schema="schema"
        :default-values="defaultValues"
        @form-submit="onSubmit"
      >
        <UiFormField
          v-slot="{ field }"
          name="oldPassword"
          :label="t('account.access.security.password.change.oldPassword.name')"
          required
        >
          <UiPasswordInput
            :placeholder="t('account.access.security.password.change.oldPassword.name')"
            :model-value="field.state.value"
            @blur="field.api.handleBlur"
            @update:model-value="field.api.handleChange"
          />
        </UiFormField>

        <UiFormField
          v-slot="{ field }"
          name="newPassword"
          :label="t('account.access.security.password.change.newPassword.name')"
          required
        >
          <UiPasswordInput
            :placeholder="t('account.access.security.password.change.newPassword.name')"
            :model-value="field.state.value"
            @blur="field.api.handleBlur"
            @update:model-value="field.api.handleChange"
          />
        </UiFormField>
      </UiForm>
    </template>

    <template #footer="{ close }">
      <UiButton variant="soft" @click="close">{{ $t('common.actions.cancel') }}</UiButton>
      <UiButton type="submit" form="change-password-form">
        {{ $t('common.actions.confirm') }}
      </UiButton>
    </template>
  </UiModal>
</template>
