<script setup lang="ts">
// Onboarding 07 · Meet Cadencia · intro (informational, split).
defineEmits<{ continue: [] }>()

const features = [
  { t: 'Practica sin riesgo', b: 'Simulaciones y objeciones reales, antes de la llamada de verdad.' },
  { t: 'Mejora medible', b: 'Cada respuesta recibe feedback y sube tu nivel.' },
  { t: 'A la medida de tu sector', b: 'Los ejemplos hablan tu idioma, no plantillas genéricas.' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="1" :total="3" theme="light">
      <div class="head">
        <div class="eyebrow">Cómo te ayuda Cadencia</div>
        <h2 class="title">Qué hará por tu equipo</h2>
        <p class="sub">
          Cadencia entrena a tu gente en las conversaciones que hacen crecer el negocio —
          sin importar qué vendas.
        </p>
      </div>
      <div class="body">
        <div v-for="f in features" :key="f.t" class="fcard">
          <div class="fcard__t">{{ f.t }}</div>
          <div class="fcard__b">{{ f.b }}</div>
        </div>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Ver cómo aplica a mí</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__main">
        <div class="onbpc-progress" :style="{ width: '200px' }">
          <span v-for="n in 3" :key="n" class="onbpc-seg" :class="{ on: n <= 1 }" />
        </div>
        <div class="pc__eyebrow">Cómo te ayuda Cadencia</div>
        <h2 class="pc__title">Qué hará por tu equipo</h2>
        <p class="pc__lede">
          Cadencia entrena a tu gente en las conversaciones que hacen crecer el negocio —
          sin importar qué vendas.
        </p>
        <div class="pc__actions">
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Ver cómo aplica a mí</button>
        </div>
      </div>
      <div class="pc__side">
        <div v-for="f in features" :key="f.t" class="pc__fcard">
          <div class="pc__fcard-t">{{ f.t }}</div>
          <div class="pc__fcard-b">{{ f.b }}</div>
        </div>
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
  font-size: 13px;
  color: var(--text-soft);
  margin: 6px 0 0;
  line-height: 1.5;
}
.body {
  flex: 1;
  padding: 4px 28px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.fcard {
  border: 1px solid var(--border);
  border-left: 3px solid var(--green);
  background: #fff;
  padding: 15px;
}
.fcard__t {
  font-size: 15px;
  font-weight: 600;
}
.fcard__b {
  font-size: 12.5px;
  color: var(--text-soft);
  line-height: 1.45;
  margin-top: 3px;
}

/* ---- desktop ---- */
.pc__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 72px;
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
  line-height: 1.12;
  letter-spacing: -0.01em;
  margin: 10px 0 16px;
  max-width: 560px;
}
.pc__lede {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-muted);
  max-width: 520px;
  margin: 0;
}
.pc__actions {
  margin-top: 40px;
}
.pc__side {
  width: 560px;
  flex: 0 0 auto;
  background: #f2f3f0;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 48px;
  gap: 18px;
}
.pc__fcard {
  background: #fff;
  border: 1px solid var(--border);
  border-left: 3px solid var(--green);
  padding: 22px;
}
.pc__fcard-t {
  font-size: 18px;
  font-weight: 600;
}
.pc__fcard-b {
  font-size: 14px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 4px;
}
</style>
