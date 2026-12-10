<script lang="ts" setup>
defineOptions({
  name: 'PageNotFound',
})

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-center size-full select-none">
    <UiEmpty
      :title="t('error.pageNotFound.title')"
      :description="t('error.pageNotFound.description')"
    >
      <template #media>
        <IconStateNotFound class="size-50 mx-auto" />
      </template>
      <template #content>
        <div class="py-4">
          <UiButton :label="t('common.actions.back')" @click="$router.back()" />
        </div>
      </template>
    </UiEmpty>
  </div>
</template>

<route lang="yaml">
meta:
  layout: blank
</route>
