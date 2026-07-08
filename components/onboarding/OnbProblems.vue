<script setup lang="ts">
// Onboarding 02 · The problems. Responsive: mobile (list) + desktop (2×2 card grid).
defineEmits<{ continue: []; skip: [] }>()

const problems = [
  { t: 'Una objeción te paraliza', b: '"Está muy caro" y ', mark: 'no sabes qué responder', tail: ' en el momento.' },
  { t: 'El seguimiento se enfría', b: 'Nadie devolvió la llamada y ', mark: 'no insististe bien', tail: '.' },
  { t: 'La llamada no cierra', b: 'Buena charla, pero ', mark: 'sin próximos pasos claros', tail: '.' },
  { t: 'Aprendes a los golpes', b: 'Cada error ', mark: 'lo pagas con un cliente real', tail: '.' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="2" theme="light">
      <div class="head">
        <div class="eyebrow">Lo que pasa a diario</div>
        <h2 class="title">Dónde se pierde el negocio</h2>
      </div>
      <div class="list">
        <div v-for="(p, i) in problems" :key="p.t" class="item">
          <div class="num">{{ i + 1 }}</div>
          <div>
            <div class="item__title">{{ p.t }}</div>
            <div class="item__body">{{ p.b }}<span class="hl">{{ p.mark }}</span>{{ p.tail }}</div>
          </div>
        </div>
      </div>
      <template #foot>
        <button class="onb-skip" @click="$emit('skip')">Saltar</button>
        <button class="onb-cta onb-cta--danger" @click="$emit('continue')">Continuar</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 2 }" />
        </div>
        <div class="pc__eyebrow">Lo que pasa a diario</div>
        <h2 class="pc__title">Dónde se pierde el negocio</h2>
      </div>
      <div class="pc__grid">
        <div v-for="(p, i) in problems" :key="p.t" class="pc__card">
          <div class="pc__num">{{ i + 1 }}</div>
          <div>
            <div class="pc__card-title">{{ p.t }}</div>
            <div class="pc__card-body">{{ p.b }}<span class="hl">{{ p.mark }}</span>{{ p.tail }}</div>
          </div>
        </div>
      </div>
      <div class="pc__foot">
        <span class="onbpc-skip" @click="$emit('skip')">Saltar</span>
        <button class="onb-cta onb-cta--danger onb-cta--lg" @click="$emit('continue')">Continuar</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.head {
  padding: 32px 28px 16px;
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
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin-top: 6px;
}
.list {
  flex: 1;
  padding: 4px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}
.num {
  width: 32px;
  height: 32px;
  background: var(--danger-wash);
  color: var(--danger);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-weight: 600;
  flex: 0 0 auto;
}
.item__title {
  font-size: 14.5px;
  font-weight: 600;
}
.item__body {
  font-size: 12.5px;
  color: var(--text-soft);
  line-height: 1.4;
}
.hl {
  background: var(--danger-wash);
  color: var(--danger-deep);
  padding: 1px 4px;
  font-weight: 600;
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
  margin-top: 40px;
}
.pc__title {
  font-family: var(--font-serif);
  font-size: 46px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.01em;
  margin-top: 8px;
}
.pc__grid {
  flex: 1;
  padding: 38px 72px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
  align-content: center;
}
.pc__card {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  background: #fff;
  border: 1px solid var(--border);
  padding: 24px;
}
.pc__num {
  width: 44px;
  height: 44px;
  background: var(--danger-wash);
  color: var(--danger);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  flex: 0 0 auto;
}
.pc__card-title {
  font-size: 18px;
  font-weight: 600;
}
.pc__card-body {
  font-size: 14px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 4px;
}
.pc__card-body .hl {
  padding: 1px 5px;
}
.pc__foot {
  padding: 24px 72px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
}
</style>
