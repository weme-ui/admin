<template>
  <UiConfigProvider locale="zh-CN">
    <UiToastProvider>
      <UiThemeProvider>
        <RouterView />
      </UiThemeProvider>
    </UiToastProvider>
  </UiConfigProvider>
</template>

<style>
body {
  @apply bg-default text-default;
}

/**
 * Transitions for layout content
 */
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.1s ease,
    transform 0.15s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateX(10px);
}
.page-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
