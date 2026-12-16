<script lang="ts" setup>
import UserMenu from '~/modules/account/components/user-menu.vue'

const { user } = useAuthUser()
</script>

<template>
  <LayoutFrame>
    <LayoutContent class="b-l b-l-border">
      <template #header>
        <UserMenu v-bind="user" />
      </template>

      <RouterView v-slot="{ Component, route }">
        <Transition name="content" mode="out-in">
          <Component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </LayoutContent>
  </LayoutFrame>
</template>
