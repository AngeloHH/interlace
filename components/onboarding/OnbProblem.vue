<script setup lang="ts">
// Onboarding 01 · The problem. Responsive: mobile (dark phone) + desktop (landscape card).
defineEmits<{ continue: []; skip: [] }>()
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="1" theme="dark">
      <div class="wrap">
        <div class="eyebrow-mint">El mundo de los negocios</div>
        <h1 class="headline">Casi todo se decide en una conversación.</h1>
        <p class="lede">
          Una venta, una renovación, un cliente que se queda o se va. El negocio no vive
          en las hojas de cálculo: vive en lo que dices cuando descuelgas el teléfono.
        </p>
        <p class="punch">Y casi nadie entrena para eso.</p>
      </div>
      <template #foot>
        <button class="onb-skip" @click="$emit('skip')">Saltar</button>
        <button class="onb-cta" @click="$emit('continue')">Continuar</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card onbpc-card--dark pc">
      <div class="pc__main">
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 1 }" />
        </div>
        <div class="pc__eyebrow">El mundo de los negocios</div>
        <h1 class="pc__headline">Casi todo se decide en una conversación.</h1>
        <p class="pc__lede">
          Una venta, una renovación, un cliente que se queda o se va. El negocio no vive
          en las hojas de cálculo: vive en lo que dices cuando descuelgas el teléfono.
        </p>
        <p class="pc__punch">Y casi nadie entrena para eso.</p>
        <div class="pc__actions">
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Continuar</button>
          <span class="onbpc-skip" @click="$emit('skip')">Saltar introducción</span>
        </div>
      </div>
      <div class="pc__side">
        <div class="pc__quote">
          <div class="pc__mark">“</div>
          <div class="pc__cap">CONVERSACIONES QUE DECIDEN</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.wrap {
  flex: 1;
  padding: 44px 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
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
  font-size: 38px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin: 16px 0 20px;
}
.lede {
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-on-dark);
  margin: 0;
}
.punch {
  margin: 28px 0 0;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 18px;
  color: var(--green-mint);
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
  color: var(--green-sage);
  margin-top: 44px;
}
.pc__headline {
  font-family: var(--font-serif);
  font-size: 58px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 20px 0 24px;
  max-width: 620px;
}
.pc__lede {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-on-dark);
  max-width: 540px;
  margin: 0;
}
.pc__punch {
  margin: 30px 0 0;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 24px;
  color: var(--green-mint);
}
.pc__actions {
  margin-top: 48px;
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
  align-items: center;
  justify-content: center;
}
.pc__quote {
  text-align: center;
}
.pc__mark {
  font-family: var(--font-serif);
  font-size: 120px;
  line-height: 1;
  color: #2f5d48;
}
.pc__cap {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  color: #3a5d4e;
}
</style>
