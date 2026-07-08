<script setup lang="ts">
// Onboarding 16 · Calculating your level (dark, loading). Auto-advances to the result.
const emit = defineEmits<{ continue: [] }>()

let timer: ReturnType<typeof setTimeout>
onMounted(() => {
  timer = setTimeout(() => emit('continue'), 2600)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <div class="screen">
      <div class="eyebrow-mint">Analizando tus respuestas</div>
      <div class="spinner spinner--sm" />
      <div class="title">Calculando tu nivel…</div>
      <p class="sub">
        Comparamos tus 3 retos con miles de conversaciones reales de tu industria.
      </p>
    </div>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card onbpc-card--dark pc">
      <div class="eyebrow-mint">Analizando tus respuestas</div>
      <div class="spinner spinner--lg" />
      <div class="title title--lg">Calculando tu nivel…</div>
      <p class="sub sub--lg">
        Comparamos tus 3 retos con miles de conversaciones reales de tu industria para
        ubicarte con precisión.
      </p>
    </section>
  </div>
</template>

<style scoped>
.screen,
.pc {
  min-height: 100vh;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px;
}
.pc {
  min-height: 0;
}
.eyebrow-mint {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.spinner {
  border-radius: 50%;
  border: 2px solid #2a2e2c;
  border-top-color: var(--green-sage);
  animation: onb-spin 1s linear infinite;
}
.spinner--sm {
  width: 120px;
  height: 120px;
  margin: 28px 0;
}
.spinner--lg {
  width: 150px;
  height: 150px;
  border-width: 3px;
  margin: 36px 0;
}
.title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
}
.title--lg {
  font-size: 36px;
}
.sub {
  font-size: 13px;
  color: #7a837e;
  margin: 8px 0 0;
  max-width: 240px;
  line-height: 1.5;
}
.sub--lg {
  font-size: 15px;
  max-width: 420px;
  margin-top: 12px;
  line-height: 1.6;
}
@keyframes onb-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
