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
.content-enter-active,
.content-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.content-enter-from {
  opacity: 0;
  transform: translateX(10px);
}
.content-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
