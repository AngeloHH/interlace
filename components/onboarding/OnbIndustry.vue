<script setup lang="ts">
// Onboarding 04 · What world are you in? (industry, single select).
defineEmits<{ continue: [] }>()

const industries = [
  { icon: 'computer', name: 'Ventas B2B / Software', sub: 'Demos, ciclos largos, decisores' },
  { icon: 'shield', name: 'Seguros', sub: 'Pólizas, renovaciones, confianza' },
  { icon: 'medical_services', name: 'Medicina / Salud', sub: 'Pacientes, equipos, aparatología' },
  { icon: 'home_work', name: 'Inmobiliaria', sub: 'Visitas, ofertas, cierres' },
  { icon: 'account_balance', name: 'Finanzas / Banca', sub: 'Créditos, inversión, asesoría' },
  { icon: 'storefront', name: 'Retail / Consumo', sub: 'Tienda, mostrador, recompra' },
]
const sel = ref(0)
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="4" theme="light">
      <div class="head">
        <div class="eyebrow">Paso 1 de 3</div>
        <h2 class="title">¿En qué parte del mundo trabajas?</h2>
        <p class="sub">Adaptamos ejemplos y objeciones a tu sector.</p>
      </div>
      <div class="body">
        <div class="grid">
          <button
            v-for="(ind, i) in industries"
            :key="ind.name"
            class="tile"
            :class="{ 'tile--on': sel === i }"
            @click="sel = i"
          >
            <div class="tile__icon"><AppIcon :name="ind.icon" :size="20" /></div>
            <div class="tile__name">{{ ind.name }}</div>
          </button>
        </div>
        <div class="other"><AppIcon name="edit" :size="15" />Otro — escríbelo</div>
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
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 4 }" />
        </div>
        <div class="pc__eyebrow">Personalización · paso 1 de 3</div>
        <h2 class="pc__title">¿En qué parte del mundo trabajas?</h2>
        <p class="pc__sub">Adaptamos ejemplos, objeciones y simulaciones a tu sector.</p>
      </div>
      <div class="pc__grid">
        <button
          v-for="(ind, i) in industries"
          :key="ind.name"
          class="pc__tile"
          :class="{ 'pc__tile--on': sel === i }"
          @click="sel = i"
        >
          <div class="pc__tile-icon"><AppIcon :name="ind.icon" :size="26" /></div>
          <div class="pc__tile-name">{{ ind.name }}</div>
          <div class="pc__tile-sub">{{ ind.sub }}</div>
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
  padding: 4px 24px;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 11px;
}
.tile {
  border: 1px solid var(--border);
  background: #fff;
  padding: 16px 14px;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
}
.tile__icon {
  font-size: 20px;
  color: var(--text-faint);
}
.tile__name {
  font-size: 13.5px;
  font-weight: 600;
  margin-top: 8px;
}
.tile--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.tile--on .tile__icon {
  color: var(--text);
}
.other {
  margin-top: 11px;
  border: 1px dashed var(--border-strong);
  background: #fff;
  padding: 13px;
  font-size: 13px;
  color: var(--text-soft);
  display: flex;
  align-items: center;
  gap: 8px;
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
  margin-top: 34px;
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
  grid-template-columns: 1fr 1fr 1fr;
  gap: 18px;
  align-content: center;
}
.pc__tile {
  border: 1px solid var(--border);
  background: #fff;
  padding: 24px;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
}
.pc__tile-icon {
  font-size: 26px;
  color: var(--text-faint);
}
.pc__tile-name {
  font-size: 16px;
  font-weight: 600;
  margin-top: 12px;
}
.pc__tile-sub {
  font-size: 12.5px;
  color: var(--text-faint);
  margin-top: 3px;
}
.pc__tile--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.pc__tile--on .pc__tile-icon {
  color: var(--text);
}
.pc__tile--on .pc__tile-sub {
  color: #3a6b57;
}
.pc__foot {
  padding: 22px 72px 40px;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid var(--border);
}
</style>
