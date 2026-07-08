<script setup lang="ts">
// Onboarding 12 · Diagnostic · intro (dark). No progress bar.
defineEmits<{ continue: [] }>()

const steps = [
  'Elegir la mejor respuesta',
  'Un mini-roleplay en vivo',
  'Detectar un error en una llamada',
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <div class="screen">
      <div class="wrap">
        <div class="eyebrow-mint">Un solo diagnóstico</div>
        <h2 class="headline">Vamos a ubicarte en el nivel correcto</h2>
        <p class="lede">
          Un test de ~3 minutos con varios retos cortos. Se adapta a cómo respondes — no
          hay respuestas que te penalicen, solo te colocan.
        </p>
        <div class="steps">
          <div v-for="(s, i) in steps" :key="s" class="step">
            <span class="step__n">{{ i + 1 }}</span>{{ s }}
          </div>
        </div>
      </div>
      <div class="foot">
        <span class="skip" @click="$emit('continue')">Saltar (empiezo en Nivel 1)</span>
        <button class="onb-cta" @click="$emit('continue')">Empezar</button>
      </div>
    </div>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card onbpc-card--dark pc">
      <div class="pc__main">
        <div class="pc__eyebrow">Un solo diagnóstico</div>
        <h2 class="pc__headline">Vamos a ubicarte en el nivel correcto</h2>
        <p class="pc__lede">
          Un test de ~3 minutos con varios retos cortos. Se adapta a cómo respondes —
          ninguna respuesta te penaliza, solo te coloca donde debes empezar.
        </p>
        <div class="pc__actions">
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Empezar diagnóstico</button>
          <span class="onbpc-skip" @click="$emit('continue')">Saltar (empiezo en Nivel 1)</span>
        </div>
      </div>
      <div class="pc__side">
        <div class="pc__side-kicker">3 retos, una sola sesión</div>
        <div v-for="(s, i) in steps" :key="s" class="pc__step">
          <span class="pc__step-n">{{ i + 1 }}</span>
          <div class="pc__step-t">{{ s }}</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.screen {
  min-height: 100vh;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
}
.wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 44px 28px;
}
.eyebrow-mint {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.headline {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin: 14px 0 18px;
}
.lede {
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-on-dark);
  margin: 0;
}
.steps {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.step {
  display: flex;
  gap: 11px;
  align-items: center;
  font-size: 13.5px;
  color: #ddeae3;
}
.step__n {
  width: 24px;
  height: 24px;
  background: #1c2320;
  color: var(--green-sage);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  flex: 0 0 auto;
}
.foot {
  padding: 16px 24px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.skip {
  font-size: 13px;
  color: #7a837e;
  cursor: pointer;
}

/* ---- desktop ---- */
.pc__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 72px;
}
.pc__eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.pc__headline {
  font-family: var(--font-serif);
  font-size: 52px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 16px 0 20px;
  max-width: 640px;
}
.pc__lede {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-on-dark);
  max-width: 560px;
  margin: 0;
}
.pc__actions {
  margin-top: 40px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.pc__side {
  width: 520px;
  flex: 0 0 auto;
  background: linear-gradient(150deg, var(--green-deep), var(--ink));
  border-left: 1px solid #2a2e2c;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 48px;
  gap: 16px;
}
.pc__side-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.pc__step {
  background: #1c2320;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.pc__step-n {
  width: 34px;
  height: 34px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 16px;
  flex: 0 0 auto;
}
.pc__step-t {
  font-size: 15px;
  font-weight: 600;
}
</style>
