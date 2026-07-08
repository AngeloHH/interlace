<script setup lang="ts">
// 06 · Fill the gap in the script. Pick the correct word from the bank.
const correctWord = 'el tiempo de implementación'
const bank = [
  'el precio',
  'el tiempo de implementación',
  'la seguridad de los datos',
  'el soporte post-venta',
]

const chosen = ref<string | null>(null)
const checked = ref(false)
const isCorrect = computed(() => chosen.value === correctWord)

const choose = (w: string) => {
  if (checked.value) return
  chosen.value = chosen.value === w ? null : w
}
const check = () => {
  if (!chosen.value) return
  if (!checked.value) checked.value = true
  else navigateTo('/result?next=/route')
}
</script>

<template>
  <div class="ej">
    <div class="card">
      <!-- top bar -->
      <header class="bar">
        <button class="bar__close" aria-label="Cerrar" @click="navigateTo('/route')">✕</button>
        <div class="bar__progress"><div class="bar__fill" style="width: 40%" /></div>
        <span class="bar__count">2/5</span>
      </header>

      <div class="content">
        <div class="inner">
          <div class="kicker">Técnica · Resumen de descubrimiento</div>
          <h2 class="title">Completa el guion</h2>
          <p class="sub">Elige la palabra que cierra la frase.</p>

          <!-- guion con hueco -->
          <div class="script">
            "Para confirmar: lo que más le preocupa es
            <span
              class="blank"
              :class="{
                'blank--filled': chosen && !checked,
                'blank--ok': checked && isCorrect,
                'blank--bad': checked && !isCorrect,
                'blank--empty': !chosen,
              }"
            >{{ chosen || '_______________' }}</span>, ¿cierto? Entonces enfoquémonos ahí."
          </div>

          <!-- feedback -->
          <div v-if="checked" class="feedback" :class="isCorrect ? 'feedback--ok' : 'feedback--bad'">
            <template v-if="isCorrect">Correcto — reflejar su prioridad confirma que escuchaste.</template>
            <template v-else>Casi. La frase resume lo que dijo el cliente: <b>{{ correctWord }}</b>.</template>
          </div>

          <!-- bank de palabras -->
          <div class="mono-h">Banco de palabras</div>
          <div class="bank">
            <button
              v-for="w in bank"
              :key="w"
              class="word"
              :class="{ 'word--used': chosen === w }"
              :disabled="checked"
              @click="choose(w)"
            >
              {{ w }}
            </button>
          </div>
        </div>
      </div>

      <footer class="foot">
        <button class="cta" :disabled="!chosen" @click="check">
          {{ checked ? 'Continuar' : 'Comprobar' }}
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* responsive focus container (mobile full / desktop card over gradient) */
.ej {
  min-height: 100vh;
  background: var(--paper);
}
.card {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--paper);
  color: var(--text);
}
@media (min-width: 900px) {
  .ej {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    background: radial-gradient(circle at 20% 0%, #eef0f4 0%, #e4e6eb 70%);
  }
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

/* top bar */
.bar {
  height: 58px;
  flex: 0 0 auto;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
  background: #fff;
}
.bar__close {
  background: none;
  border: none;
  font-size: 18px;
  color: var(--text-faint);
  cursor: pointer;
  line-height: 1;
}
.bar__progress {
  flex: 1;
  height: 4px;
  background: var(--border);
}
.bar__fill {
  height: 100%;
  background: var(--green);
}
.bar__count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-soft);
}
@media (min-width: 900px) {
  .bar {
    height: 74px;
    gap: 24px;
    padding: 0 40px;
  }
  .bar__close {
    font-size: 22px;
  }
  .bar__count {
    font-size: 13px;
  }
}

/* content */
.content {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 26px 24px;
}
@media (min-width: 900px) {
  .content {
    padding: 48px 40px;
    align-items: flex-start;
  }
}
.inner {
  width: 820px;
  max-width: 100%;
}
.kicker {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.title {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  margin: 10px 0 6px;
}
.sub {
  font-size: 14px;
  color: var(--text-soft);
  margin: 0 0 26px;
}

/* guion */
.script {
  background: #fff;
  border: 1px solid var(--border);
  padding: 28px;
  font-size: 21px;
  line-height: 1.7;
  font-family: var(--font-serif);
}
@media (min-width: 900px) {
  .script {
    padding: 32px;
    font-size: 24px;
  }
}
.blank {
  display: inline-block;
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 600;
  padding: 3px 14px;
  border-bottom: 2px solid;
  vertical-align: middle;
}
@media (min-width: 900px) {
  .blank {
    font-size: 17px;
  }
}
.blank--empty {
  color: var(--text-faint);
  background: var(--paper-2);
  border-bottom-color: var(--border-strong);
  letter-spacing: 1px;
}
.blank--filled {
  color: var(--green);
  background: var(--green-wash);
  border-bottom-color: var(--green);
}
.blank--ok {
  color: var(--green);
  background: var(--green-wash);
  border-bottom-color: var(--green);
}
.blank--bad {
  color: var(--danger);
  background: var(--danger-wash);
  border-bottom-color: var(--danger);
}

/* feedback */
.feedback {
  margin-top: 18px;
  padding: 13px 16px;
  border-left: 3px solid;
  font-size: 13.5px;
  line-height: 1.5;
}
.feedback--ok {
  background: #f0f5f2;
  border-color: var(--green);
  color: #2e5647;
}
.feedback--bad {
  background: var(--danger-wash);
  border-color: var(--danger);
  color: var(--danger-deep);
}

/* bank de palabras */
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 32px 0 14px;
}
.bank {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.word {
  border: 1px solid var(--border);
  background: #fff;
  padding: 13px 20px;
  font-size: 15px;
  font-family: var(--font-sans);
  color: var(--text);
  cursor: pointer;
  transition: border-color 0.12s ease, background 0.12s ease;
}
.word:hover:not(:disabled) {
  border-color: var(--green);
}
.word--used {
  border: 1px dashed var(--border-strong);
  background: var(--paper-2);
  color: #b8bfb9;
}
.word:disabled {
  cursor: default;
}

/* footer */
.foot {
  flex: 0 0 auto;
  border-top: 1px solid var(--border);
  padding: 16px 22px 20px;
  display: flex;
  justify-content: center;
  background: #fff;
}
.cta {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 16px;
  width: 100%;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
  transition: filter 0.12s ease;
}
.cta:hover:not(:disabled) {
  filter: brightness(1.08);
}
.cta:disabled {
  opacity: 0.4;
  cursor: default;
}
@media (min-width: 900px) {
  .foot {
    padding: 20px 40px;
  }
  .cta {
    width: auto;
    padding: 16px 70px;
  }
}
</style>
