<script setup lang="ts">
// Onboarding 09 · Plans and budget (informational, 3 plans).
defineEmits<{ continue: [] }>()
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="3" :total="3" theme="light">
      <div class="head">
        <div class="eyebrow">Planes</div>
        <h2 class="title">Se ajusta a tu presupuesto</h2>
      </div>
      <div class="body">
        <div class="plan">
          <div class="plan__row">
            <div class="plan__name">Individual</div>
            <div class="plan__price">Gratis</div>
          </div>
          <div class="plan__desc">Rutas base, racha y práctica diaria.</div>
        </div>
        <div class="plan plan--pop">
          <div class="plan__row">
            <div class="plan__name">Equipo <span class="tag">Popular</span></div>
            <div class="plan__price plan__price--green">$/usuario</div>
          </div>
          <div class="plan__desc plan__desc--green">Liga, panel del manager y objeciones a medida.</div>
        </div>
        <div class="plan plan--dark">
          <div class="plan__row">
            <div class="plan__name">Empresa</div>
            <div class="plan__price plan__price--mint">A medida</div>
          </div>
          <div class="plan__desc plan__desc--onDark">
            Para soluciones complejas: <b>equipo dedicado de training</b> que arma el contenido contigo.
          </div>
        </div>
        <div class="note">Empieza gratis; cambia de plan cuando tu equipo crezca.</div>
      </div>
      <template #foot>
        <div class="mfoot">
          <button class="btn-ghost2 mfoot__half" @click="$emit('continue')">Hablar con ventas</button>
          <button class="onb-cta mfoot__half" @click="$emit('continue')">Empezar gratis</button>
        </div>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__head">
        <div class="onbpc-progress" :style="{ width: '200px' }">
          <span v-for="n in 3" :key="n" class="onbpc-seg on" />
        </div>
        <div class="pc__eyebrow">Planes</div>
        <h2 class="pc__title">Se ajusta a tu presupuesto</h2>
        <p class="pc__sub">
          Empieza gratis y crece con tu equipo. Para necesidades complejas, te acompaña un
          equipo dedicado.
        </p>
      </div>
      <div class="pc__grid">
        <div class="pc__plan">
          <div class="pc__plan-name">Individual</div>
          <div class="pc__plan-price">Gratis</div>
          <div class="pc__plan-list">• Rutas base<br />• Racha y práctica diaria<br />• Biblioteca básica de objeciones</div>
        </div>
        <div class="pc__plan pc__plan--pop">
          <div class="pc__plan-head">
            <div class="pc__plan-name">Equipo</div>
            <span class="tag">Popular</span>
          </div>
          <div class="pc__plan-price pc__plan-price--green">$ / usuario</div>
          <div class="pc__plan-list pc__plan-list--green">
            • Todo lo de Individual<br />• Liga y ranking de equipo<br />• Panel del manager<br />• Objeciones a medida
          </div>
        </div>
        <div class="pc__plan pc__plan--dark">
          <div class="pc__plan-name">Empresa</div>
          <div class="pc__plan-price pc__plan-price--mint">A medida</div>
          <div class="pc__plan-list pc__plan-list--onDark">
            • Todo lo de Equipo<br />• <b>Equipo dedicado de training</b><br />• Contenido armado contigo<br />• Integraciones y SSO
          </div>
        </div>
      </div>
      <div class="pc__foot">
        <div class="pc__note">¿Necesitas algo complejo? Un equipo dedicado arma el training contigo.</div>
        <div class="pc__actions">
          <button class="pc__ghost" @click="$emit('continue')">Hablar con ventas</button>
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Empezar gratis</button>
        </div>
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
.body {
  flex: 1;
  padding: 2px 24px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.plan {
  border: 1px solid var(--border);
  background: #fff;
  padding: 14px;
}
.plan--pop {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.plan--dark {
  background: var(--ink);
  color: #fff;
}
.plan__row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.plan__name {
  font-size: 14px;
  font-weight: 700;
}
.plan__price {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
}
.plan__price--green {
  color: var(--green);
}
.plan__price--mint {
  color: var(--green-mint);
  font-size: 15px;
}
.tag {
  font-family: var(--font-mono);
  font-size: 9px;
  background: var(--green);
  color: #fff;
  padding: 2px 6px;
  margin-left: 4px;
}
.plan__desc {
  font-size: 12px;
  color: var(--text-soft);
  margin-top: 3px;
}
.plan__desc--green {
  color: #2e5647;
}
.plan__desc--onDark {
  color: var(--text-on-dark);
  line-height: 1.45;
}
.plan__desc--onDark b {
  color: #fff;
}
.note {
  background: #f0f5f2;
  padding: 11px 13px;
  font-size: 11.5px;
  line-height: 1.5;
  color: #2e5647;
}
.mfoot {
  display: flex;
  gap: 10px;
  width: 100%;
}
.mfoot__half {
  flex: 1;
  border-radius: 0;
}
.btn-ghost2 {
  border: 1px solid var(--border-strong);
  background: #fff;
  color: var(--text);
  font-weight: 600;
  font-size: 14px;
  padding: 14px;
  cursor: pointer;
  font-family: var(--font-sans);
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
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  align-content: center;
}
.pc__plan {
  background: #fff;
  border: 1px solid var(--border);
  padding: 28px;
  display: flex;
  flex-direction: column;
}
.pc__plan--pop {
  background: var(--green-wash);
  border: 2px solid var(--green);
}
.pc__plan--dark {
  background: var(--ink);
  color: #fff;
  border: 1px solid var(--ink);
}
.pc__plan-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.pc__plan-name {
  font-size: 16px;
  font-weight: 700;
}
.pc__plan-price {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  margin: 8px 0 14px;
}
.pc__plan-price--green {
  color: var(--green);
}
.pc__plan-price--mint {
  color: var(--green-mint);
  font-size: 30px;
}
.pc__plan-list {
  font-size: 13.5px;
  color: var(--text-soft);
  line-height: 1.7;
}
.pc__plan-list--green {
  color: #2e5647;
}
.pc__plan-list--onDark {
  color: var(--text-on-dark);
}
.pc__plan-list--onDark b {
  color: #fff;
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
  max-width: 480px;
}
.pc__actions {
  display: flex;
  gap: 14px;
}
.pc__ghost {
  border: 1px solid var(--border-strong);
  background: transparent;
  color: var(--text);
  font-weight: 600;
  font-size: 16px;
  padding: 16px 30px;
  cursor: pointer;
  font-family: var(--font-sans);
}
</style>
