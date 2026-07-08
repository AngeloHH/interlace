<script setup lang="ts">
// Reusable frame for an onboarding screen.
// Provides the segmented progress bar and the theme (dark/light),
// and exposes slots for the body and footer. See [[cadencia-design-source]].
withDefaults(
  defineProps<{
    active: number // segmento activo (1-based)
    total?: number // total de segmentos del bloque
    theme?: 'dark' | 'light'
  }>(),
  { total: 6, theme: 'light' },
)
</script>

<template>
  <section class="scr" :class="theme === 'dark' ? 'scr--dark' : 'scr--light'">
    <div class="progress">
      <span
        v-for="n in total"
        :key="n"
        class="seg"
        :class="{ 'seg--on': n <= active }"
      />
    </div>

    <div class="body">
      <slot />
    </div>

    <div class="foot">
      <slot name="foot" />
    </div>
  </section>
</template>

<style scoped>
.scr {
  flex: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
}
.scr--dark {
  background: var(--ink);
  color: #fff;
}
.scr--light {
  background: var(--paper);
  color: var(--text);
}
.progress {
  display: flex;
  gap: 5px;
  padding: 16px 24px 0;
}
.seg {
  flex: 1;
  height: 3px;
  background: #2a2e2c;
}
.scr--light .seg {
  background: #e0e5e1;
}
.seg--on {
  background: var(--green-sage);
}
.scr--light .seg--on {
  background: var(--green);
}
.body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.foot {
  padding: 16px 24px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
