<script lang="ts" setup>
defineOptions({
  name: 'PageNotFound',
})
</script>

<template>
  <div class="flex flex-center size-full select-none">
    <UiEmpty title="页面不存在" description="您访问的页面不存在，请检查您的输入是否正确。">
      <template #media>
        <IconEmptyNotFound class="size-50 mx-auto" />
      </template>
      <template #content>
        <div class="py-4">
          <UiButton variant="outline" label="返 回" @click="$router.back()" />
        </div>
      </template>
    </UiEmpty>
  </div>
</template>

<route lang="yaml">
meta:
  layout: blank
</route>
