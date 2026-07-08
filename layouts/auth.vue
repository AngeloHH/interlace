<script setup lang="ts">
// Full-screen layout for login / signup (no app shell).
</script>

<template>
  <div class="auth-canvas">
    <slot />
  </div>
</template>

<style scoped>
.auth-canvas {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: radial-gradient(circle at 20% 0%, #eef0f4 0%, #e4e6eb 70%);
}

/* On mobile the login is full-screen dark: no gutter or gradient. */
@media (max-width: 899px) {
  .auth-canvas {
    align-items: stretch;
    padding: 0;
    background: var(--ink);
  }
}
</style>
