<script lang="ts" setup>
import * as v from 'valibot'

const { t } = useI18n()

const schema = v.pipe(
  v.object({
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
    confirmPassword: v.config(
      v.pipe(
        v.string(),
        v.nonEmpty(t('account.access.security.password.change.confirmPassword.required')),
        v.minLength(8, t('account.access.security.password.change.confirmPassword.minLength')),
      ),
      { abortPipeEarly: true },
    ),
  }),
  v.forward(
    v.partialCheck(
      [['newPassword'], ['confirmPassword']],
      (input) =>
        !input.newPassword || !input.confirmPassword || input.newPassword === input.confirmPassword,
      t('account.access.security.password.change.confirmPassword.match'),
    ),
    ['confirmPassword'],
  ),
)

const defaultValues = {
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
}

function onSubmit(values: typeof defaultValues) {
  console.log(values)
}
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
      name="oldPassword"
      :label="t('account.access.security.password.change.oldPassword.name')"
      required
    >
      <UiPasswordInput
        :placeholder="t('account.access.security.password.change.oldPassword.name')"
        :model-value="field.state.value"
        class="w-3/5"
        toggle-visibility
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
        class="w-3/5"
        toggle-visibility
        @blur="field.api.handleBlur"
        @update:model-value="field.api.handleChange"
      />
    </UiFormField>

    <UiFormField
      v-slot="{ field }"
      name="confirmPassword"
      :label="t('account.access.security.password.change.confirmPassword.name')"
      required
    >
      <UiPasswordInput
        :placeholder="t('account.access.security.password.change.confirmPassword.name')"
        :model-value="field.state.value"
        class="w-3/5"
        toggle-visibility
        @blur="field.api.handleBlur"
        @update:model-value="field.api.handleChange"
      />
    </UiFormField>

    <div class="pt-2">
      <UiButton
        type="submit"
        variant="outline"
        :label="t('account.access.security.password.change.name')"
        class="px-xl"
      />
    </div>
  </UiForm>
</template>
