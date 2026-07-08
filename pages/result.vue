<script setup lang="ts">
// Exercise wrap-up: "16 · Calculando tu nivel" → "03 · Resultado".
// Reached after finishing an exercise via /result?next=<destination>.
definePageMeta({ layout: false })

const route = useRoute()
const next = computed(() => (route.query.next as string) || '/route')

const phase = ref<'calc' | 'result'>('calc')
let timer: ReturnType<typeof setTimeout>
onMounted(() => {
  timer = setTimeout(() => (phase.value = 'result'), 2600)
})
onBeforeUnmount(() => clearTimeout(timer))

const analysis = [
  { ok: true, t: 'Reformulaste el precio como valor' },
  { ok: true, t: 'Hiciste una pregunta de descubrimiento' },
  { ok: false, t: 'Evita interrumpir al cliente al inicio' },
]
</script>

<template>
  <div class="res">
    <!-- ===== PHASE 1 · CALCULATING (16) ===== -->
    <section v-if="phase === 'calc'" class="calc">
      <div class="calc__kicker">Analizando tu respuesta</div>
      <div class="spinner" />
      <div class="calc__title">Calculando tu nivel…</div>
      <p class="calc__sub">
        Comparamos tu respuesta con miles de conversaciones reales de tu industria.
      </p>
    </section>

    <!-- ===== PHASE 2 · RESULT (03) ===== -->
    <section v-else class="card">
      <div class="card__body">
        <div class="inner">
          <div class="kicker">Roleplay completado</div>
          <div class="hero">
            <h2 class="hero__title">Muy convincente.<br />Superaste la objeción.</h2>
            <div class="score">
              <div class="score__n">88</div>
              <div class="score__l">Puntaje</div>
            </div>
          </div>
          <div class="sub">Competidor más barato · Unidad 03</div>

          <div class="stats">
            <div class="stat">
              <div class="stat__v stat__v--green">+55</div>
              <div class="stat__l">XP ganados</div>
            </div>
            <div class="stat">
              <div class="stat__v">Nivel 7</div>
              <div class="stat__l">Alcanzado</div>
            </div>
            <div class="stat">
              <div class="stat__v">#4</div>
              <div class="stat__l">Liga Oro ▲2</div>
            </div>
          </div>

          <div class="cols">
            <div class="analysis">
              <div class="mono-h">Análisis de tu respuesta</div>
              <div v-for="a in analysis" :key="a.t" class="aitem">
                <span class="aitem__ico" :class="a.ok ? 'aitem__ico--ok' : 'aitem__ico--bad'">
                  {{ a.ok ? '✓' : '!' }}
                </span>
                <span class="aitem__t">{{ a.t }}</span>
              </div>
            </div>
            <div class="badge">
              <div class="badge__icon"><AppIcon name="workspace_premium" :size="22" /></div>
              <div>
                <div class="badge__kicker">Insignia desbloqueada</div>
                <div class="badge__name">Rompe-objeciones</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer class="foot">
        <button class="btn btn-ghost">Ver transcripción</button>
        <button class="btn btn-primary foot__cta" @click="navigateTo(next)">Continuar</button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
/* responsive focus container (mobile full / desktop card over gradient) */
.res {
  min-height: 100vh;
  background: var(--paper);
}
@media (min-width: 900px) {
  .res {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    background: radial-gradient(circle at 20% 0%, #eef0f4 0%, #e4e6eb 70%);
  }
}

/* ===== PHASE 1 · calculating ===== */
.calc {
  min-height: 100vh;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px;
}
@media (min-width: 900px) {
  .calc {
    width: 1400px;
    max-width: 100%;
    height: 880px;
    max-height: 88vh;
    min-height: 0;
    border: 1px solid var(--ink);
    box-shadow: var(--shadow-panel);
  }
}
.calc__kicker {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.spinner {
  width: 150px;
  height: 150px;
  border: 3px solid #2a2e2c;
  border-top-color: var(--green-sage);
  border-radius: 50%;
  margin: 36px 0;
  animation: res-spin 1s linear infinite;
}
@keyframes res-spin {
  to {
    transform: rotate(360deg);
  }
}
.calc__title {
  font-family: var(--font-serif);
  font-size: 36px;
  font-weight: 600;
}
.calc__sub {
  font-size: 15px;
  color: #7a837e;
  max-width: 420px;
  line-height: 1.6;
  margin: 12px 0 0;
}

/* ===== PHASE 2 · result ===== */
.card {
  min-height: 100vh;
  background: var(--paper);
  color: var(--text);
  display: flex;
  flex-direction: column;
}
@media (min-width: 900px) {
  .card {
    width: 1400px;
    max-width: 100%;
    height: 880px;
    max-height: 88vh;
    min-height: 0;
    border: 1px solid var(--border-2);
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}
.card__body {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 40px 24px;
}
@media (min-width: 900px) {
  .card__body {
    padding: 48px 40px;
  }
}
.inner {
  width: 860px;
  max-width: 100%;
}
.kicker {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green);
}
.hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-top: 10px;
}
.hero__title {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.01em;
}
.score {
  width: 130px;
  height: 130px;
  flex: 0 0 auto;
  background: linear-gradient(135deg, var(--green), #0f5c44);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.score__n {
  font-family: var(--font-serif);
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
}
.score__l {
  font-size: 10px;
  letter-spacing: 0.1em;
  opacity: 0.85;
  margin-top: 4px;
  text-transform: uppercase;
}
.sub {
  font-size: 14px;
  color: var(--text-soft);
  margin-top: 12px;
}
.stats {
  display: flex;
  gap: 20px;
  margin-top: 30px;
}
.stat {
  flex: 1;
  border-top: 2px solid var(--ink);
  padding-top: 14px;
}
.stat__v {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
}
.stat__v--green {
  color: var(--green);
}
.stat__l {
  font-size: 11px;
  color: var(--text-faint);
  letter-spacing: 0.05em;
  margin-top: 2px;
  text-transform: uppercase;
}
.cols {
  display: flex;
  gap: 24px;
  margin-top: 30px;
}
.analysis {
  flex: 1;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 14px;
}
.aitem {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 11px;
}
.aitem__ico {
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex: 0 0 auto;
}
.aitem__ico--ok {
  background: var(--green-wash);
  color: var(--green);
}
.aitem__ico--bad {
  background: var(--danger-wash);
  color: var(--danger);
}
.aitem__t {
  font-size: 14px;
  color: #3a433e;
}
.badge {
  width: 340px;
  flex: 0 0 auto;
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 22px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.badge__icon {
  width: 52px;
  height: 52px;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex: 0 0 auto;
}
.badge__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  opacity: 0.7;
}
.badge__name {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  margin-top: 3px;
}
.foot {
  flex: 0 0 auto;
  border-top: 1px solid var(--border);
  padding: 20px 40px;
  display: flex;
  justify-content: center;
  gap: 16px;
  background: #fff;
}
.foot__cta {
  padding: 16px 60px;
}

/* responsive */
@media (max-width: 899px) {
  .hero {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .hero__title {
    font-size: 28px;
  }
  .cols {
    flex-direction: column;
  }
  .badge {
    width: 100%;
  }
  .foot {
    padding: 16px;
  }
  .btn {
    flex: 1;
  }
  .foot__cta {
    padding: 16px;
  }
}
</style>
