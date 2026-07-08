<script setup lang="ts">
// Exercise · "Spot the mistake" — same chat design as #13 (ExChoose).
// A 4-message transcript (client · seller · seller · client). The seller messages
// (right) are gradable: tapping them turns green (good) or red (bad).
// The first seller message is the wrong one.
type Msg = {
  side: 'in' | 'out' // in = client (left) · out = seller (right)
  text: string
  error?: boolean // only on 'out': whether it is the wrong line
}

const chat: Msg[] = [
  { side: 'in', text: 'Me interesa, pero está fuera de nuestro presupuesto este año.' },
  { side: 'out', text: 'Le puedo hacer un 20% de descuento ahora mismo.', error: true },
  {
    side: 'out',
    text: '¿Qué parte del presupuesto sería el obstáculo — el monto o cómo se distribuye?',
    error: false,
  },
  { side: 'in', text: 'Es más el momento; el monto podríamos justificarlo si vemos retorno rápido.' },
]

// Indices of messages already revealed (after clicking).
const revealed = reactive<Record<number, boolean>>({})
const mark = (i: number) => {
  if (chat[i].side === 'out') revealed[i] = true
}
// The challenge is complete when the wrong line is found.
const found = computed(() => chat.some((m, i) => m.error && revealed[i]))

const state = (m: Msg, i: number) => {
  if (m.side !== 'out' || !revealed[i]) return ''
  return m.error ? 'bad' : 'ok'
}

const next = () => {
  if (found.value) navigateTo('/result?next=/route')
}
</script>

<template>
  <div class="ej">
    <div class="card">
      <!-- top bar -->
      <header class="bar">
        <button class="bar__close" aria-label="Cerrar" @click="navigateTo('/')">✕</button>
        <div class="bar__progress">
          <span class="seg seg--on" />
          <span class="seg seg--on" />
          <span class="seg seg--on" />
        </div>
        <span class="bar__count">Reto 3/3</span>
      </header>

      <!-- content -->
      <div class="content">
        <div class="inner">
          <div class="kicker">Toca la frase del vendedor que estuvo mal</div>

          <!-- transcript -->
          <div class="chat">
            <div
              v-for="(m, i) in chat"
              :key="i"
              class="msg"
              :class="m.side === 'in' ? 'msg--in' : 'msg--out'"
            >
              <!-- client (left) -->
              <template v-if="m.side === 'in'">
                <div class="avatar avatar--client">C</div>
                <div class="bubble">"{{ m.text }}"</div>
              </template>

              <!-- vendedor (derecha) · evaluable -->
              <template v-else>
                <button
                  class="bubble bubble--me evaluable"
                  :class="state(m, i)"
                  @click="mark(i)"
                >
                  "{{ m.text }}"
                  <span v-if="state(m, i) === 'bad'" class="tag tag--bad">Error</span>
                  <span v-else-if="state(m, i) === 'ok'" class="tag tag--ok">Bien</span>
                </button>
                <div class="avatar avatar--me">V</div>
              </template>
            </div>
          </div>

          <!-- feedback al encontrar el error -->
          <div v-if="found" class="feedback">
            <b>Ese fue el error.</b> Saltar directo al descuento entrena al cliente a
            regatear y esconde el verdadero problema: el <b>momento</b>, no el precio.
          </div>
        </div>
      </div>

      <!-- footer -->
      <footer class="foot">
        <button class="next" :disabled="!found" @click="next">
          {{ found ? 'Siguiente' : 'Encuentra el error' }}
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* ===== contenedor responsive (igual que #13) ===== */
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
    height: 820px;
    max-height: 88vh;
    min-height: 0;
    border: 1px solid var(--border-2);
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}

/* ===== top bar ===== */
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
  display: flex;
  gap: 6px;
}
.seg {
  flex: 1;
  height: 5px;
  background: #e0e5e1;
}
.seg--on {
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
  .seg {
    height: 6px;
  }
  .bar__count {
    font-size: 13px;
  }
}

/* ===== content ===== */
.content {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 26px 24px;
}
.inner {
  width: 820px;
  max-width: 100%;
}
@media (min-width: 900px) {
  .content {
    padding: 48px 40px;
    align-items: flex-start;
  }
}
.kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
}
@media (min-width: 900px) {
  .kicker {
    font-size: 12px;
  }
}

/* ===== conversation ===== */
.chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 18px 0 20px;
}
.msg {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  max-width: 90%;
}
.msg--in {
  align-self: flex-start;
}
.msg--out {
  align-self: flex-end;
  flex-direction: row;
}
.avatar {
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 14px;
  color: #fff;
}
.avatar--client {
  background: var(--green);
}
.avatar--me {
  background: var(--ink);
}
.bubble {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px 20px;
  font-family: var(--font-serif);
  font-size: 16px;
  line-height: 1.5;
}
.bubble--me {
  text-align: right;
  color: var(--text);
}
/* vendedor evaluable: clicable hasta que se revela */
.evaluable {
  cursor: pointer;
  font-family: var(--font-serif);
  transition: border-color 0.12s ease, background 0.12s ease;
}
.evaluable:hover {
  border-color: var(--green);
}
.evaluable.ok {
  border: 2px solid var(--green);
  background: var(--green-wash);
  cursor: default;
}
.evaluable.bad {
  border: 2px solid var(--danger);
  background: var(--danger-wash);
  cursor: default;
}
.tag {
  display: inline-block;
  margin-left: 10px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 2px 7px;
  vertical-align: middle;
}
.tag--ok {
  background: var(--green);
  color: #fff;
}
.tag--bad {
  background: var(--danger);
  color: #fff;
}
@media (min-width: 900px) {
  .chat {
    margin: 20px 0 24px;
  }
  .avatar {
    width: 44px;
    height: 44px;
    font-size: 15px;
  }
  .bubble {
    padding: 18px 22px;
    font-size: 18px;
  }
}

/* ===== feedback ===== */
.feedback {
  background: #f0f5f2;
  border-left: 3px solid var(--green);
  padding: 14px 16px;
  font-size: 13.5px;
  line-height: 1.55;
  color: #2e5647;
}
@media (min-width: 900px) {
  .feedback {
    font-size: 14.5px;
    padding: 16px 20px;
  }
}

/* ===== footer ===== */
.foot {
  flex: 0 0 auto;
  border-top: 1px solid var(--border);
  padding: 14px 22px 20px;
  display: flex;
  justify-content: center;
  background: #fff;
}
.next {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 15px;
  width: 100%;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
  transition: filter 0.12s ease;
}
.next:hover:not(:disabled) {
  filter: brightness(1.08);
}
.next:disabled {
  opacity: 0.4;
  cursor: default;
}
@media (min-width: 900px) {
  .foot {
    padding: 20px 40px;
  }
  .next {
    width: auto;
    padding: 16px 70px;
  }
}
</style>
