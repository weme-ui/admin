<script lang="ts" setup>
import type { ContentPageProps } from '~/components/content/page.props'

const props = defineProps<Omit<ContentPageProps, 'breakpoint'>>()

const breakpoint = computed(() => ({
  mobile: 'w-full',
  tablet: 'w-xl',
  laptop: 'w-2xl',
  desktop: 'w-4xl',
}))
</script>

<template>
  <ContentPage v-bind="props" :breakpoint="breakpoint">
    <template v-if="!!$slots.header" #header>
      <slot name="header" />
    </template>

    <template v-if="!!$slots.title" #title>
      <slot name="title" />
    </template>

    <template v-if="!!$slots.description" #description>
      <slot name="description" />
    </template>

    <template v-if="!!$slots.actions" #actions>
      <slot name="actions" />
    </template>

    <template #default="{ breakpoint }">
      <slot :breakpoint="breakpoint" />
    </template>
  </ContentPage>
</template>
