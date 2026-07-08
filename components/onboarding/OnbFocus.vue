<script setup lang="ts">
// Onboarding 11 · Your focus (presets, single select). Dark "Confirmar enfoque" button.
defineEmits<{ continue: [] }>()

const single = [
  { t: 'Solo corregir mensajes', s: 'Texto y follow-ups' },
  { t: 'Solo mejorar mis notas', s: 'Notas post-llamada / CRM' },
  { t: 'Solo manejo de objeciones', s: 'Esta área nada más' },
]
const presets = [
  { t: 'Apoyo moderado', s: 'Varias áreas: objeciones + cierre + seguimiento.', chipIco: 'trending_up', chip: 'Más usada en Ventas B2B', chipDark: false },
  { t: 'Programa de tu empresa', s: 'Ruta a medida: prospección + objeciones + notas.', chipIco: 'domain', chip: 'Creada por tu empresa', chipDark: true },
]
// indices: 0-2 single, 3-4 preset. Preselected: moderate support (3).
const sel = ref(3)
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="2" :total="2" theme="light">
      <div class="head">
        <div class="eyebrow">Tu enfoque</div>
        <h2 class="title">¿En qué quieres enfocarte?</h2>
        <p class="sub">Un área puntual o un apoyo más amplio.</p>
      </div>
      <div class="body">
        <button
          v-for="(o, i) in single"
          :key="o.t"
          class="opt"
          :class="{ 'opt--on': sel === i }"
          @click="sel = i"
        >
          <div class="opt__t">{{ o.t }}</div>
          <div class="opt__s">{{ o.s }}</div>
        </button>
        <button
          v-for="(p, i) in presets"
          :key="p.t"
          class="preset"
          :class="{ 'preset--on': sel === i + 3 }"
          @click="sel = i + 3"
        >
          <div class="preset__t">{{ p.t }}</div>
          <div class="preset__s">{{ p.s }}</div>
          <span class="preset__chip" :class="{ 'preset__chip--deep': p.chipDark }"><AppIcon :name="p.chipIco" :size="13" />{{ p.chip }}</span>
        </button>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block cta-dark" @click="$emit('continue')">Confirmar enfoque</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress" :style="{ width: '160px' }">
          <span v-for="n in 2" :key="n" class="onbpc-seg on" />
        </div>
        <div class="pc__eyebrow">Tu enfoque</div>
        <h2 class="pc__title">¿En qué quieres enfocar tu práctica?</h2>
        <p class="pc__sub">
          Un área puntual, o un apoyo más amplio — incluyendo el más usado en tu industria
          y el que creó tu empresa.
        </p>
      </div>
      <div class="pc__cols">
        <div class="pc__col">
          <div class="pc__coltitle">Enfoque puntual</div>
          <button
            v-for="(o, i) in single"
            :key="o.t"
            class="pc__opt"
            :class="{ 'pc__opt--on': sel === i }"
            @click="sel = i"
          >
            <div class="pc__opt-t">{{ o.t }}</div>
            <div class="pc__opt-s">{{ o.s }}</div>
          </button>
        </div>
        <div class="pc__col">
          <div class="pc__coltitle">Apoyo con preset</div>
          <button
            v-for="(p, i) in presets"
            :key="p.t"
            class="pc__preset"
            :class="{ 'pc__preset--on': sel === i + 3 }"
            @click="sel = i + 3"
          >
            <div class="pc__preset-t">{{ p.t }}</div>
            <div class="pc__preset-s">{{ p.s }}</div>
            <div class="pc__preset-chipwrap">
              <span class="pc__preset-chip" :class="{ 'pc__preset-chip--deep': p.chipDark }"><AppIcon :name="p.chipIco" :size="13" />{{ p.chip }}</span>
            </div>
          </button>
        </div>
      </div>
      <div class="pc__foot">
        <div class="pc__note">Puedes cambiar tu enfoque cuando quieras desde ajustes.</div>
        <button class="onb-cta onb-cta--lg cta-dark" @click="$emit('continue')">Confirmar enfoque</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cta-dark {
  background: var(--ink);
}

/* ---- mobile ---- */
.head {
  padding: 24px 24px 12px;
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
  font-size: 24px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin-top: 5px;
}
.sub {
  font-size: 12px;
  color: var(--text-soft);
  margin: 5px 0 0;
}
.body {
  flex: 1;
  padding: 2px 24px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.opt {
  border: 1px solid var(--border);
  background: #fff;
  padding: 12px 14px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.opt__t {
  font-size: 13.5px;
  font-weight: 600;
}
.opt__s {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 1px;
}
.preset {
  border: 2px solid var(--ink);
  background: var(--paper-2);
  padding: 12px 14px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.preset--on {
  outline: 3px solid var(--green-wash);
}
.preset__t {
  font-size: 13.5px;
  font-weight: 700;
}
.preset__s {
  font-size: 11px;
  color: #3a433e;
  margin-top: 1px;
}
.preset__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 7px;
  font-family: var(--font-mono);
  font-size: 9px;
  background: var(--ink);
  color: #fff;
  padding: 3px 8px;
}
.preset__chip--deep {
  background: var(--green-deep);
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
.pc__cols {
  flex: 1;
  padding: 32px 72px;
  display: flex;
  gap: 24px;
  align-items: stretch;
}
.pc__col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.pc__coltitle {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.pc__opt {
  border: 1px solid var(--border);
  background: #fff;
  padding: 20px 22px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.pc__opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.pc__opt-t {
  font-size: 17px;
  font-weight: 600;
}
.pc__opt-s {
  font-size: 13px;
  color: var(--text-faint);
  margin-top: 3px;
}
.pc__preset {
  border: 2px solid var(--ink);
  background: var(--paper-2);
  padding: 22px;
  flex: 1;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.pc__preset--on {
  outline: 3px solid var(--green-wash);
}
.pc__preset-t {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--ink);
}
.pc__preset-s {
  font-size: 13.5px;
  color: #3a433e;
  margin-top: 4px;
}
.pc__preset-chipwrap {
  margin-top: auto;
  padding-top: 16px;
}
.pc__preset-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  background: var(--ink);
  color: #fff;
  padding: 5px 10px;
}
.pc__preset-chip--deep {
  background: var(--green-deep);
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
  color: var(--text-soft);
}
</style>
