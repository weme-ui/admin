<script lang="ts" setup>
const { t } = useI18n()
</script>

<template>
  <div class="flex-(~ center) min-h-96">
    <UiEmpty
      :title="t('notification.empty.title')"
      :description="t('notification.empty.description')"
    >
      <template #media>
        <IconStateMessage class="size-40 mx-auto" />
      </template>
    </UiEmpty>
  </div>
</template>
