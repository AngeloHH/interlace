<script setup lang="ts">
// Onboarding 10 · Your goal (single select).
defineEmits<{ continue: [] }>()

const goals = [
  { t: 'Conseguir más reuniones', s: 'Prospección y apertura' },
  { t: 'Cerrar más tratos', s: 'Negociación y cierre' },
  { t: 'Manejar objeciones sin trabarme', s: 'Objeciones y reencuadre' },
  { t: 'Mejorar mi seguimiento', s: 'Cadencia y buzón de voz' },
]
const sel = ref(0)
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="1" :total="2" theme="light">
      <div class="head">
        <div class="eyebrow">Tu objetivo</div>
        <h2 class="title">¿Qué quieres lograr?</h2>
        <p class="sub">Priorizamos tus lecciones según esto.</p>
      </div>
      <div class="body">
        <button
          v-for="(g, i) in goals"
          :key="g.t"
          class="opt"
          :class="{ 'opt--on': sel === i }"
          @click="sel = i"
        >
          <span class="opt__box">{{ sel === i ? '✓' : '' }}</span>
          <span class="opt__meta">
            <span class="opt__t">{{ g.t }}</span>
            <span class="opt__s">{{ g.s }}</span>
          </span>
        </button>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Continuar</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress" :style="{ width: '160px' }">
          <span v-for="n in 2" :key="n" class="onbpc-seg" :class="{ on: n <= 1 }" />
        </div>
        <div class="pc__eyebrow">Tu objetivo</div>
        <h2 class="pc__title">¿Qué quieres lograr?</h2>
        <p class="pc__sub">Priorizamos tus lecciones y simulaciones según tu meta principal.</p>
      </div>
      <div class="pc__grid">
        <button
          v-for="(g, i) in goals"
          :key="g.t"
          class="pc__opt"
          :class="{ 'pc__opt--on': sel === i }"
          @click="sel = i"
        >
          <span class="pc__box">{{ sel === i ? '✓' : '' }}</span>
          <span>
            <span class="pc__opt-t">{{ g.t }}</span>
            <span class="pc__opt-s">{{ g.s }}</span>
          </span>
        </button>
      </div>
      <div class="pc__foot">
        <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Continuar</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.head {
  padding: 30px 28px 16px;
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.title {
  font-family: var(--font-serif);
  font-size: 27px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin-top: 5px;
}
.sub {
  font-size: 12.5px;
  color: var(--text-soft);
  margin: 6px 0 0;
}
.body {
  flex: 1;
  padding: 4px 28px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.opt {
  display: flex;
  gap: 13px;
  align-items: center;
  border: 1px solid var(--border);
  background: #fff;
  padding: 15px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.opt__box {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex: 0 0 auto;
}
.opt--on .opt__box {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.opt__meta {
  flex: 1;
}
.opt__t {
  display: block;
  font-size: 14.5px;
  font-weight: 600;
}
.opt__s {
  display: block;
  font-size: 11.5px;
  color: var(--text-faint);
}
.opt--on .opt__s {
  color: #3a6b57;
}

/* ---- desktop ---- */
.pc {
  flex-direction: column;
}
.pc__head {
  padding: 44px 72px 0;
}
.pc__eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.pc__title {
  font-family: var(--font-serif);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.01em;
  margin-top: 8px;
}
.pc__sub {
  font-size: 15px;
  color: var(--text-soft);
  margin: 8px 0 0;
}
.pc__grid {
  flex: 1;
  padding: 32px 72px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  align-content: center;
}
.pc__opt {
  display: flex;
  gap: 16px;
  align-items: center;
  border: 1px solid var(--border);
  background: #fff;
  padding: 24px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.pc__opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.pc__box {
  width: 28px;
  height: 28px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex: 0 0 auto;
}
.pc__opt--on .pc__box {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.pc__opt-t {
  display: block;
  font-size: 18px;
  font-weight: 600;
}
.pc__opt-s {
  display: block;
  font-size: 13px;
  color: var(--text-faint);
}
.pc__opt--on .pc__opt-s {
  color: #3a6b57;
}
.pc__foot {
  padding: 22px 72px 40px;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid var(--border);
}
</style>
