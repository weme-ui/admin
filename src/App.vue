<template>
  <UiConfigProvider>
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

/**
 * Gradient border
 */
.gradient-border {
  border: 1px solid transparent;
  background:
    linear-gradient(
        color-mix(in oklab, var(--neutral-2) 85%, transparent),
        color-mix(in oklab, var(--neutral-2) 85%, transparent)
      )
      padding-box,
    linear-gradient(
        135deg,
        var(--border-elevated) 0%,
        var(--border) 45%,
        var(--border-elevated) 100%
      )
      border-box;
}
</style>
