<script setup lang="ts">
// Exercise · "Mini roleplay" — onboarding view #14 (diagnostic · Reto 2/3).
// Purple dark theme specific to roleplay. Reply to Laura (by voice or text).
// Diagnostic: no single correct answer. "Terminar respuesta" moves to the next.
const recording = ref(true) // the diagnostic starts "listening" (red dot)

// waveform heights (static, as in the design)
const bars = [12, 24, 16, 28, 14, 22, 26, 12, 20, 30, 18, 24]

// live transcript (based on #02 · roleplay lesson)
const transcript = [
  { who: 'Laura', me: false, t: '00:05', text: 'Gracias por llamar, aunque le adelanto que estamos cómodos con quien tenemos.' },
  { who: 'Tú', me: true, t: '00:14', text: 'Lo entiendo. ¿Qué es lo que mejor les funciona hoy con ese proveedor?' },
  { who: 'Laura', me: false, t: '00:26', highlight: true, text: '"Ya trabajamos con otro proveedor y estamos cómodos. ¿Por qué debería considerar cambiar?"' },
]

const finish = () => navigateTo('/result?next=/exercises/3')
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
          <span class="seg" />
        </div>
        <span class="bar__count">Reto 2/3</span>
      </header>

      <div class="body">
        <!-- scenario -->
        <div class="stage">
          <div class="tagline">
            <span class="rec" :class="{ 'rec--live': recording }" />
            Roleplay · responde a Laura
          </div>

          <div class="who">
            <div class="who__avatar">LM</div>
            <div class="who__meta">
              <div class="who__name">Laura Medina</div>
              <div class="who__role">Gerente de compras</div>
            </div>
          </div>

          <div class="say">
            "Ya trabajamos con otro proveedor y, la verdad, estamos cómodos. ¿Por qué
            debería siquiera considerar cambiar?"
          </div>

          <!-- tu turno -->
          <div class="turn">
            <div class="turn__label">Tu turno · responde en voz alta o escribe</div>
            <div class="wave" :class="{ 'wave--live': recording }">
              <span v-for="(h, i) in bars" :key="i" class="wave__bar" :style="{ height: h + 'px' }" />
            </div>
          </div>
        </div>

        <!-- live transcript (from #02) -->
        <aside class="transcript">
          <div class="transcript__head">
            <span class="transcript__title">Transcripción en vivo</span>
            <span class="transcript__timer"><span class="transcript__dot" />00:38</span>
          </div>
          <div class="transcript__body">
            <div v-for="(m, i) in transcript" :key="i" class="tmsg">
              <div class="tmsg__head">
                <span class="tmsg__avatar" :class="m.me ? 'tmsg__avatar--me' : 'tmsg__avatar--them'">
                  {{ m.me ? 'A' : 'LM' }}
                </span>
                <span class="tmsg__who" :class="{ 'tmsg__who--me': m.me }">{{ m.who }}</span>
                <span class="tmsg__t">{{ m.t }}</span>
              </div>
              <div class="tmsg__text" :class="{ 'tmsg__text--hl': m.highlight }">{{ m.text }}</div>
            </div>
            <!-- you typing -->
            <div class="tmsg tmsg--dim">
              <div class="tmsg__head">
                <span class="tmsg__avatar tmsg__avatar--me">A</span>
                <span class="tmsg__who tmsg__who--me">Tú</span>
                <span class="tmsg__t">escribiendo…</span>
              </div>
              <div class="typing"><span /><span /><span /></div>
            </div>
          </div>
          <div class="transcript__foot">
            Sin presión — no hay una única respuesta correcta. La transcripción se guarda con tu resultado.
          </div>
        </aside>
      </div>

      <!-- footer -->
      <footer class="foot">
        <button class="next" @click="finish">
          <span class="next__dot" />Terminar respuesta
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* ===== responsive container (purple dark theme) ===== */
.ej {
  min-height: 100vh;
  background: #1b1a20;
}
.card {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #1b1a20;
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
    border: 1px solid #1b1a20;
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}

/* ===== top bar ===== */
.bar {
  height: 58px;
  flex: 0 0 auto;
  border-bottom: 1px solid #2e2c36;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
}
.bar__close {
  background: none;
  border: none;
  font-size: 18px;
  color: #6e6a78;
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
  background: #2e2c36;
}
.seg--on {
  background: var(--green-sage);
}
.bar__count {
  font-family: var(--font-mono);
  font-size: 11px;
  color: #9ba49f;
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

/* ===== cuerpo ===== */
.body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}
@media (min-width: 900px) {
  .body {
    flex-direction: row;
  }
}
.stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 18px 24px;
  min-height: 0;
}
@media (min-width: 900px) {
  .stage {
    padding: 40px 56px;
  }
}

/* indicador de roleplay */
.tagline {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #b7b2c2;
}
@media (min-width: 900px) {
  .tagline {
    font-size: 12px;
  }
}
.rec {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff5c5c;
  flex: 0 0 auto;
}
.rec--live {
  animation: rec-pulse 1.4s ease-in-out infinite;
}
@media (min-width: 900px) {
  .rec {
    width: 9px;
    height: 9px;
  }
}
@keyframes rec-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(255, 92, 92, 0.35);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(255, 92, 92, 0);
  }
}

/* Laura */
.who {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin: 8px 0 20px;
}
.who__avatar {
  width: 62px;
  height: 62px;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  flex: 0 0 auto;
}
.who__meta {
  text-align: center;
}
.who__name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
}
.who__role {
  font-size: 12px;
  color: #b7b2c2;
}
@media (min-width: 900px) {
  .who {
    flex-direction: row;
    align-items: center;
    gap: 16px;
    margin: 26px 0 22px;
  }
  .who__avatar {
    width: 64px;
    height: 64px;
    font-size: 24px;
  }
  .who__meta {
    text-align: left;
  }
  .who__name {
    font-size: 20px;
  }
  .who__role {
    font-size: 13px;
    color: #9ba49f;
  }
}

/* lo que dice Laura */
.say {
  background: #26242e;
  padding: 14px 16px;
  font-size: 14.5px;
  line-height: 1.5;
  color: #edebf2;
}
@media (min-width: 900px) {
  .say {
    font-family: var(--font-serif);
    font-size: 18px;
    line-height: 1.6;
    padding: 22px 24px;
    max-width: 70%;
  }
}

/* tu turno */
.turn {
  margin-top: auto;
  background: #26242e;
  border: 1px solid #3a3844;
  padding: 14px 16px;
}
@media (min-width: 900px) {
  .turn {
    background: none;
    border: none;
    border-top: 1px solid #2e2c36;
    padding: 22px 0 0;
  }
}
.turn__label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8e8a98;
  margin-bottom: 10px;
}
@media (min-width: 900px) {
  .turn__label {
    font-size: 12px;
    margin-bottom: 14px;
  }
}
.wave {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 30px;
}
@media (min-width: 900px) {
  .wave {
    gap: 5px;
    height: 46px;
  }
}
.wave__bar {
  width: 3px;
  background: var(--green-sage);
}
.wave__bar:nth-child(even) {
  background: #8fb8a5;
}
@media (min-width: 900px) {
  .wave__bar {
    width: 4px;
  }
}
.wave--live .wave__bar {
  animation: wave-bounce 1s ease-in-out infinite;
}
.wave--live .wave__bar:nth-child(3n) {
  animation-delay: 0.15s;
}
.wave--live .wave__bar:nth-child(3n + 1) {
  animation-delay: 0.3s;
}
@keyframes wave-bounce {
  0%,
  100% {
    transform: scaleY(0.6);
  }
  50% {
    transform: scaleY(1);
  }
}

/* live transcript panel (from #02) */
.transcript {
  display: flex;
  flex-direction: column;
  background: #161519;
  border-top: 1px solid #2e2c36;
}
@media (min-width: 900px) {
  .transcript {
    width: 400px;
    flex: 0 0 auto;
    border-top: none;
    border-left: 1px solid #2e2c36;
    overflow: hidden;
  }
}
.transcript__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px 14px;
  border-bottom: 1px solid #2e2c36;
}
.transcript__title {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8e8a98;
}
.transcript__timer {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #ff5c5c;
}
.transcript__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff5c5c;
}
.transcript__body {
  flex: 1;
  overflow: auto;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.tmsg--dim {
  opacity: 0.6;
}
.tmsg__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.tmsg__avatar {
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  flex: 0 0 auto;
}
.tmsg__avatar--them {
  background: var(--green);
}
.tmsg__avatar--me {
  background: #3a3844;
}
.tmsg__who {
  font-size: 12px;
  font-weight: 600;
  color: #edebf2;
}
.tmsg__who--me {
  color: var(--green-sage);
}
.tmsg__t {
  font-family: var(--font-mono);
  font-size: 10px;
  color: #6e6a78;
}
.tmsg__text {
  font-size: 13.5px;
  line-height: 1.55;
  color: #b7b2c2;
  padding-left: 30px;
}
.tmsg__text--hl {
  padding: 12px 14px;
  margin-left: 30px;
  background: #26242e;
  color: #edebf2;
  font-family: var(--font-serif);
}
.typing {
  display: flex;
  gap: 5px;
  padding-left: 30px;
  align-items: center;
}
.typing span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #6e6a78;
}
.transcript__foot {
  padding: 14px 22px;
  border-top: 1px solid #2e2c36;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  line-height: 1.5;
  color: #8e8a98;
  text-align: center;
}

/* ===== footer ===== */
.foot {
  flex: 0 0 auto;
  border-top: 1px solid #2e2c36;
  padding: 12px 22px 20px;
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  transition: filter 0.12s ease;
}
.next:hover {
  filter: brightness(1.08);
}
.next__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
}
@media (min-width: 900px) {
  .foot {
    padding: 20px 40px;
  }
  .next {
    width: auto;
    padding: 16px 60px;
  }
}
</style>
