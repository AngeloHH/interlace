<script setup lang="ts">
// Onboarding 06 · Find your role (multi-select + assistant).
defineEmits<{ continue: [] }>()

const roles = reactive([
  { name: 'SDR · Prospección', sub: 'Abrir puertas y calificar', on: true },
  { name: 'Ejecutivo de cierre', sub: 'Negociar y cerrar', on: true },
  { name: 'Soporte / Customer Success', sub: 'Retener y hacer crecer', on: false },
  { name: 'Cobranza', sub: 'Acuerdos y promesas de pago', on: false },
])
const count = computed(() => roles.filter((r) => r.on).length)
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="6" theme="light">
      <div class="head">
        <div class="eyebrow">Paso 2 de 3 · elige los que apliquen</div>
        <h2 class="title">¿Cuál es tu rol?</h2>
        <p class="sub">Puedes elegir más de uno — es normal en equipos pequeños.</p>
      </div>
      <div class="body">
        <div class="list">
          <button
            v-for="r in roles"
            :key="r.name"
            class="opt"
            :class="{ 'opt--on': r.on }"
            @click="r.on = !r.on"
          >
            <span class="opt__box">{{ r.on ? '✓' : '' }}</span>
            <span class="opt__meta">
              <span class="opt__name">{{ r.name }}</span>
              <span class="opt__sub">{{ r.sub }}</span>
            </span>
          </button>
        </div>
        <div class="assist">
          <div class="assist__kicker">¿No sabes cuál es?</div>
          <div class="assist__input">"Consigo citas y a veces yo mismo cierro…"</div>
          <div class="assist__hint">
            <span class="assist__spark"><AppIcon name="auto_awesome" :size="11" /></span>
            <span>Sugerencia: <b>SDR</b> + <b>Ejecutivo de cierre</b></span>
          </div>
        </div>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">
          Continuar ({{ count }} {{ count === 1 ? 'rol' : 'roles' }})
        </button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 6 }" />
        </div>
        <div class="pc__eyebrow">Personalización · paso 2 de 3 · elige los que apliquen</div>
        <h2 class="pc__title">¿Cuál es tu rol?</h2>
        <p class="pc__sub">
          Puedes elegir más de uno — en equipos pequeños es normal llevar varios sombreros.
        </p>
      </div>
      <div class="pc__cols">
        <div class="pc__grid">
          <button
            v-for="r in roles"
            :key="r.name"
            class="pc__opt"
            :class="{ 'pc__opt--on': r.on }"
            @click="r.on = !r.on"
          >
            <span class="pc__box">{{ r.on ? '✓' : '' }}</span>
            <span>
              <span class="pc__opt-name">{{ r.name }}</span>
              <span class="pc__opt-sub">{{ r.sub }}</span>
            </span>
          </button>
        </div>
        <aside class="pc__assist">
          <div class="pc__assist-kicker">¿No sabes cuál es tu rol?</div>
          <div class="pc__assist-title">Descríbelo y te ayudo</div>
          <div class="pc__assist-input">
            "Consigo las citas y a veces yo mismo cierro el trato con el cliente…"
          </div>
          <div class="pc__assist-label">Según lo que describes</div>
          <div class="pc__assist-sugg">
            <span class="pc__spark"><AppIcon name="auto_awesome" :size="13" /></span>
            <div>Encajas con <b>SDR</b> + <b>Ejecutivo de cierre</b>.</div>
          </div>
          <div class="pc__assist-foot">
            Aplicaremos ambas rutas y podrás ajustarlas cuando quieras.
          </div>
        </aside>
      </div>
      <div class="pc__foot">
        <span class="pc__count">{{ count }} {{ count === 1 ? 'rol seleccionado' : 'roles seleccionados' }}</span>
        <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Continuar</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.head {
  padding: 26px 24px 12px;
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
  font-size: 25px;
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
}
.list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.opt {
  display: flex;
  gap: 12px;
  align-items: center;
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
.opt__box {
  width: 22px;
  height: 22px;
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
.opt__name {
  display: block;
  font-size: 14px;
  font-weight: 600;
}
.opt__sub {
  display: block;
  font-size: 11px;
  color: var(--text-faint);
}
.opt--on .opt__sub {
  color: #3a6b57;
}
.assist {
  margin-top: 14px;
  background: var(--ink);
  padding: 14px;
  color: #fff;
}
.assist__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green-mint);
}
.assist__input {
  background: var(--ink-surface);
  border: 1px solid var(--ink-border);
  padding: 9px 11px;
  font-size: 12px;
  color: var(--text-on-dark);
  margin-top: 8px;
}
.assist__hint {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-top: 10px;
  font-size: 11.5px;
  color: var(--green-mint);
}
.assist__hint b {
  color: #fff;
}
.assist__spark {
  width: 18px;
  height: 18px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  flex: 0 0 auto;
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
  margin-top: 30px;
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
  margin: 6px 0 0;
}
.pc__cols {
  flex: 1;
  padding: 30px 72px;
  display: flex;
  gap: 28px;
  min-height: 0;
}
.pc__grid {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  align-content: start;
}
.pc__opt {
  display: flex;
  gap: 14px;
  align-items: center;
  border: 1px solid var(--border);
  background: #fff;
  padding: 20px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.pc__opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.pc__box {
  width: 26px;
  height: 26px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex: 0 0 auto;
}
.pc__opt--on .pc__box {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.pc__opt-name {
  display: block;
  font-size: 16px;
  font-weight: 600;
}
.pc__opt-sub {
  display: block;
  font-size: 12.5px;
  color: var(--text-faint);
}
.pc__opt--on .pc__opt-sub {
  color: #3a6b57;
}
.pc__assist {
  width: 400px;
  flex: 0 0 auto;
  background: var(--ink);
  color: #fff;
  padding: 28px;
  display: flex;
  flex-direction: column;
}
.pc__assist-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green-mint);
}
.pc__assist-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  margin: 8px 0 14px;
}
.pc__assist-input {
  background: var(--ink-surface);
  border: 1px solid var(--ink-border);
  padding: 14px 16px;
  font-size: 14px;
  color: var(--text-on-dark);
  line-height: 1.5;
}
.pc__assist-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #7a837e;
  margin: 18px 0 10px;
}
.pc__assist-sugg {
  background: #1c2320;
  border-left: 3px solid var(--green-sage);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13.5px;
  color: #ddeae3;
}
.pc__assist-sugg b {
  color: #fff;
}
.pc__spark {
  width: 26px;
  height: 26px;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex: 0 0 auto;
}
.pc__assist-foot {
  margin-top: auto;
  font-size: 12px;
  color: #7a837e;
  line-height: 1.5;
  padding-top: 16px;
}
.pc__foot {
  padding: 22px 72px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
}
.pc__count {
  font-size: 14px;
  color: var(--text-faint);
}
</style>
