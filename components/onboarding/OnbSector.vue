<script setup lang="ts">
// Onboarding 08 · In your sector (per-sector analogy, informational).
defineEmits<{ continue: [] }>()

const roles = [
  { label: 'Recepción / triage', role: 'Prospección', b: 'Decide a quién atender primero. <b>Cadencia</b> entrena tu apertura y a calificar rápido.' },
  { label: 'Especialista', role: 'Cierre', b: 'Convence del tratamiento correcto. <b>Cadencia</b> entrena manejo de objeciones y cierre.' },
  { label: 'Seguimiento', role: 'Retención', b: 'Logra que el paciente vuelva. <b>Cadencia</b> entrena la llamada de seguimiento y renovación.' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="2" :total="3" theme="light">
      <div class="head">
        <span class="badge">Adaptado a: Medicina / Salud</span>
        <h2 class="title">Como en una clínica, cada rol convence distinto</h2>
      </div>
      <div class="body">
        <div v-for="r in roles" :key="r.role" class="rcard">
          <div class="rcard__t">{{ r.label }} → <span class="green">{{ r.role }}</span></div>
          <div class="rcard__b" v-html="r.b" />
        </div>
        <div class="note">
          Mismos productos, explicados con los roles de <b>tu</b> mundo — no con teoría genérica.
        </div>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Ver planes</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress" :style="{ width: '200px' }">
          <span v-for="n in 3" :key="n" class="onbpc-seg" :class="{ on: n <= 2 }" />
        </div>
        <span class="pc__badge">Adaptado a: Medicina / Salud</span>
        <h2 class="pc__title">Como en una clínica, cada rol convence distinto</h2>
        <p class="pc__sub">Los mismos productos de Cadencia, explicados con los roles de tu mundo.</p>
      </div>
      <div class="pc__grid">
        <div v-for="r in roles" :key="r.role" class="pc__rcard">
          <div class="pc__rcard-label">{{ r.label }}</div>
          <div class="pc__rcard-role">{{ r.role }}</div>
          <div class="pc__rcard-b" v-html="r.b" />
        </div>
      </div>
      <div class="pc__foot">
        <span class="pc__note">Cambia de sector cuando quieras</span>
        <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Ver planes</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.head {
  padding: 26px 24px 12px;
}
.badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--green-wash);
  color: var(--green);
  padding: 3px 9px;
}
.title {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin-top: 8px;
}
.body {
  flex: 1;
  padding: 2px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.rcard {
  background: #fff;
  border: 1px solid var(--border);
  padding: 13px 15px;
}
.rcard__t {
  font-size: 13.5px;
  font-weight: 600;
}
.rcard__b {
  font-size: 12px;
  color: var(--text-soft);
  line-height: 1.45;
  margin-top: 4px;
}
.green {
  color: var(--green);
}
.note {
  background: #f0f5f2;
  padding: 12px 14px;
  font-size: 12px;
  line-height: 1.5;
  color: #2e5647;
}

/* ---- desktop ---- */
.pc {
  flex-direction: column;
}
.pc__head {
  padding: 44px 72px 0;
}
.pc__badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--green-wash);
  color: var(--green);
  padding: 4px 11px;
}
.pc__title {
  font-family: var(--font-serif);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.01em;
  margin-top: 10px;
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
  gap: 20px;
  align-content: center;
}
.pc__rcard {
  background: #fff;
  border: 1px solid var(--border);
  border-top: 3px solid var(--green);
  padding: 26px;
  display: flex;
  flex-direction: column;
}
.pc__rcard-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.pc__rcard-role {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  color: var(--green);
  margin: 6px 0 4px;
}
.pc__rcard-b {
  font-size: 14px;
  color: #3a433e;
  line-height: 1.55;
}
.pc__foot {
  padding: 22px 72px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
}
.pc__note {
  font-size: 13px;
  color: var(--text-faint);
}
</style>
