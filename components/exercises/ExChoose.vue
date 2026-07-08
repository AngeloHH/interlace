<script setup lang="ts">
// Exercise · "Choose the best answer" — onboarding view #13 (diagnostic).
// Light surface, top bar (✕ + progress + "Reto 1/3"), client message with
// avatar "C", option cards and "Siguiente". On choosing, your answer appears as
// a bubble on the opposite side (chat). Diagnostic: no visible correct/incorrect.
const clientMessage = 'Me interesa, pero ahora mismo no es prioridad para nosotros.'

const options = [
  { id: 'a', text: 'Sin problema, ¿le escribo el próximo trimestre?' },
  { id: 'b', text: 'Entiendo. ¿Qué tendría que cambiar para que sí lo fuera?' },
  { id: 'c', text: '¿Y si le hago un descuento para que sea prioridad?' },
  { id: 'd', text: '¿Quién más debería estar en esta conversación?' },
]

const selection = ref<string | null>(null)
const selectionText = computed(
  () => options.find((o) => o.id === selection.value)?.text ?? '',
)

const choose = (oid: string) => {
  selection.value = oid
}

// round history (Speed round bars): hit · miss · pending
const history = ['ok', 'ok', 'ok', 'miss', 'ok', 'pending', 'pending', 'pending']
const next = () => {
  if (selection.value) navigateTo('/result?next=/exercises/2')
}
</script>

<template>
  <div class="ej">
    <div class="card">
      <!-- top bar: close + progress + counter -->
      <header class="bar">
        <button class="bar__close" aria-label="Cerrar" @click="navigateTo('/')">✕</button>
        <div class="bar__progress">
          <span class="seg seg--on" />
          <span class="seg" />
          <span class="seg" />
        </div>
        <span class="bar__count">Reto 1/3</span>
      </header>

      <!-- content -->
      <div class="content">
        <div class="inner">
          <div class="kicker">Elige la mejor respuesta</div>

          <!-- conversation -->
          <div class="chat">
            <div class="msg msg--in">
              <div class="avatar avatar--client">C</div>
              <div class="bubble">"{{ clientMessage }}"</div>
            </div>
            <div v-if="selection" class="msg msg--out">
              <div class="bubble bubble--me">"{{ selectionText }}"</div>
              <div class="avatar avatar--me">Tú</div>
            </div>
          </div>

          <!-- options -->
          <div class="opts">
            <button
              v-for="o in options"
              :key="o.id"
              class="opt"
              :class="{ 'opt--on': selection === o.id }"
              @click="choose(o.id)"
            >
              "{{ o.text }}"
            </button>
          </div>

          <!-- round history (green / orange bars) -->
          <div class="trk">
            <span v-for="(s, i) in history" :key="i" class="trk__bar" :class="`trk__bar--${s}`" />
          </div>
        </div>
      </div>

      <!-- footer -->
      <footer class="foot">
        <button class="next" :disabled="!selection" @click="next">Siguiente</button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* ===== contenedor responsive ===== */
.ej {
  min-height: 100vh;
  background: var(--ink);
}
.card {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--ink);
  color: #fff;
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
    border: 1px solid var(--ink);
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}

/* ===== top bar ===== */
.bar {
  height: 58px;
  flex: 0 0 auto;
  border-bottom: 1px solid #2a2e2c;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
}
.bar__close {
  background: none;
  border: none;
  font-size: 18px;
  color: #7a837e;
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
  background: #2a2e2c;
}
.seg--on {
  background: var(--green-sage);
}
.bar__count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: #7a837e;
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
  color: var(--green-sage);
}
@media (min-width: 900px) {
  .kicker {
    font-size: 12px;
  }
}

/* ===== conversation (client left · you right) ===== */
.chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 18px 0 24px;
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
  background: #33382f;
  font-size: 12px;
}
.bubble {
  background: #20241f;
  border: 1px solid #33382f;
  color: #edeeec;
  padding: 16px 20px;
  font-family: var(--font-serif);
  font-size: 16px;
  line-height: 1.5;
}
.bubble--me {
  background: rgba(20, 121, 90, 0.25);
  border: 1px solid rgba(127, 211, 172, 0.4);
  color: #eef2ef;
  text-align: right;
  animation: reply-in 0.22s ease;
}
@media (min-width: 900px) {
  .chat {
    margin: 20px 0 28px;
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
@keyframes reply-in {
  from {
    opacity: 0;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ===== options ===== */
.opts {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.opt {
  background: #20241f;
  border: 1px solid #33382f;
  padding: 16px 18px;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.45;
  color: #e8ece9;
  transition: border-color 0.12s ease, background 0.12s ease;
}
.opt:hover {
  border-color: var(--green-sage);
}
.opt--on {
  border: 2px solid var(--green-sage);
  background: rgba(20, 121, 90, 0.22);
}
@media (min-width: 900px) {
  .opts {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .opt {
    padding: 20px;
    font-size: 15px;
  }
}

/* ===== history (green / orange bars, like the Speed round) ===== */
.trk {
  display: flex;
  gap: 6px;
  justify-content: center;
  margin-top: 30px;
}
.trk__bar {
  width: 20px;
  height: 6px;
  background: #33382f; /* pendiente */
}
.trk__bar--ok {
  background: var(--green-sage);
}
.trk__bar--miss {
  background: #d97742; /* naranja (fallo) */
}

/* ===== footer ===== */
.foot {
  flex: 0 0 auto;
  border-top: 1px solid #2a2e2c;
  padding: 14px 22px 20px;
  display: flex;
  justify-content: center;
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
