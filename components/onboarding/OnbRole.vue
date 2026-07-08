<script setup lang="ts">
// Onboarding 05 · Role · why it matters (dark screen, informational).
defineEmits<{ continue: [] }>()

const chips = [
  { role: 'SDR', verb: 'abre' },
  { role: 'Cierre', verb: 'convierte' },
  { role: 'CS', verb: 'retiene' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="5" theme="dark">
      <div class="wrap">
        <div class="eyebrow-mint">Tu rol</div>
        <h2 class="headline">Cada quien juega un rol en la conversación.</h2>
        <p class="lede">
          Un SDR abre puertas; un ejecutivo cierra; soporte retiene. No es lo mismo, y
          entrenar el rol equivocado te frena.
        </p>
        <div class="warn">
          <div class="warn__kicker">Si no tienes claro tu rol…</div>
          <div class="warn__body">
            Hablas de más, cierras antes de tiempo o dejas ir al cliente por atender lo
            que no te toca.
          </div>
        </div>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Encontrar mi rol</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card onbpc-card--dark pc">
      <div class="pc__main">
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 5 }" />
        </div>
        <div class="pc__eyebrow">Tu rol</div>
        <h2 class="pc__headline">Cada quien juega un rol en la conversación.</h2>
        <p class="pc__lede">
          Un SDR abre puertas; un ejecutivo cierra; soporte retiene. No es lo mismo, y
          entrenar el rol equivocado te frena.
        </p>
        <div class="pc__actions">
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Encontrar mi rol</button>
        </div>
      </div>
      <div class="pc__side">
        <div class="pc__warn">
          <div class="pc__warn-kicker">Si no tienes claro tu rol…</div>
          <div class="pc__warn-body">
            Hablas de más, cierras antes de tiempo o dejas ir al cliente por atender lo
            que no te toca.
          </div>
        </div>
        <div class="pc__chips">
          <div v-for="c in chips" :key="c.role" class="pc__chip">
            <div class="pc__chip-role">{{ c.role }}</div>
            <div class="pc__chip-verb">{{ c.verb }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px 28px;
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
.warn {
  margin-top: 22px;
  background: #241a18;
  border-left: 3px solid #e05a45;
  padding: 14px 16px;
}
.warn__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ee8888;
}
.warn__body {
  font-size: 13.5px;
  color: #f3e4e0;
  line-height: 1.5;
  margin-top: 6px;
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
  margin-top: 40px;
}
.pc__headline {
  font-family: var(--font-serif);
  font-size: 52px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 18px 0 22px;
  max-width: 640px;
}
.pc__lede {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-on-dark);
  max-width: 560px;
  margin: 0;
}
.pc__actions {
  margin-top: 44px;
}
.pc__side {
  width: 520px;
  flex: 0 0 auto;
  background: linear-gradient(150deg, #2a1a16, var(--ink));
  border-left: 1px solid #2a2e2c;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 48px;
}
.pc__warn {
  background: #241a18;
  border-left: 3px solid #e05a45;
  padding: 24px;
}
.pc__warn-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ee8888;
}
.pc__warn-body {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.35;
  color: #f3e4e0;
  margin-top: 12px;
}
.pc__chips {
  margin-top: 20px;
  display: flex;
  gap: 12px;
}
.pc__chip {
  flex: 1;
  background: #1c2320;
  padding: 14px;
  text-align: center;
}
.pc__chip-role {
  font-family: var(--font-serif);
  font-size: 22px;
  color: var(--green-sage);
}
.pc__chip-verb {
  font-size: 11px;
  color: #8fb8a5;
}
</style>
