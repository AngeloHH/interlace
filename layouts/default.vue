<script setup lang="ts">
// App shell: sidebar + main area.
// On mobile the sidebar becomes a drawer, with an always-visible top bar
// (brand + ☰ button). Used by the Manager Panel dashboards.
const drawer = ref(false)

// Close the drawer whenever the route changes (just in case).
const route = useRoute()
watch(() => route.path, () => (drawer.value = false))
</script>

<template>
  <div class="shell">
    <!-- mobile top bar -->
    <div class="mobilebar">
      <button class="mobilebar__menu" aria-label="Abrir menú" @click="drawer = true">☰</button>
      <div class="mobilebar__brand">
        <span class="mobilebar__mark" />
        <span class="mobilebar__name">Cadencia</span>
      </div>
    </div>

    <AppSidebar :open="drawer" @close="drawer = false" />
    <div v-if="drawer" class="backdrop" @click="drawer = false" />

    <div class="shell__main">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  height: 100vh;
  background: var(--paper);
  color: var(--text);
  overflow: hidden;
}
.shell__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}

/* mobile top bar */
.mobilebar {
  display: none;
}
.backdrop {
  display: none;
}

@media (max-width: 899px) {
  .shell {
    flex-direction: column;
  }
  .mobilebar {
    display: flex;
    align-items: center;
    gap: 14px;
    height: 56px;
    flex: 0 0 auto;
    background: var(--ink);
    color: #fff;
    padding: 0 18px;
    z-index: 40;
  }
  .mobilebar__menu {
    background: none;
    border: none;
    color: #fff;
    font-size: 22px;
    cursor: pointer;
    line-height: 1;
    padding: 0;
  }
  .mobilebar__brand {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .mobilebar__mark {
    width: 22px;
    height: 22px;
    background: var(--green);
  }
  .mobilebar__name {
    font-family: var(--font-serif);
    font-size: 20px;
    font-weight: 600;
  }
  .backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(20, 24, 26, 0.5);
    z-index: 50;
  }
}
</style>
