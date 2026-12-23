<script setup lang="ts">
import Empty from '../../components/empty.vue'

const { t } = useI18n()

const unreadCount = ref(0)
</script>

<template>
  <ContentPage
    :title="t('notification.inbox.index.name')"
    :description="t('notification.inbox.index.description', { count: unreadCount })"
    :ui="{ root: 'px-3' }"
  >
    <Empty />
  </ContentPage>
</template>

<route>
{
  "meta": {
    "layout": "with-sidebar"
  }
}
</route>
