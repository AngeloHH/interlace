<script setup lang="ts">
// 48 · Speed duel · same objection, fastest correct answer wins (1v1).
// Dark focus mode. 6 rounds against a rival (Diego). On finish → /result.
type Opt = { t: string; correct: boolean }
type Round = { obj: string; options: Opt[] }

const rounds: Round[] = [
  {
    obj: '"Ya trabajamos con otro proveedor y estamos cómodos."',
    options: [
      { t: '"¿Qué es lo que mejor les funciona hoy? Veamos si lo complementamos."', correct: true },
      { t: '"Nosotros somos mejores, cámbiese."', correct: false },
      { t: '"Ah, ok. ¿Le llamo en unos meses?"', correct: false },
    ],
  },
  {
    obj: '"Está muy caro para lo que ofrecen."',
    options: [
      { t: '"¿Comparado con qué? Veamos el retorno antes que el precio."', correct: true },
      { t: '"Puedo conseguirle un descuento."', correct: false },
      { t: '"Entiendo, es una inversión grande."', correct: false },
    ],
  },
  {
    obj: '"No es el momento, quizá el próximo trimestre."',
    options: [
      { t: '"¿Qué tendría que cambiar para que sí sea el momento?"', correct: true },
      { t: '"Le llamo en 3 meses entonces."', correct: false },
      { t: '"¿Le mando info por correo mientras?"', correct: false },
    ],
  },
  {
    obj: '"Necesito consultarlo con mi equipo."',
    options: [
      { t: '"Perfecto. ¿Qué les preocuparía? Se lo dejo listo para presentarlo."', correct: true },
      { t: '"Claro, quedo atento."', correct: false },
      { t: '"¿Cuándo cree que lo decidan?"', correct: false },
    ],
  },
  {
    obj: '"No veo la diferencia con lo que ya usamos."',
    options: [
      { t: '"¿Qué es lo que más les gustaría mejorar de lo que usan hoy?"', correct: true },
      { t: '"Somos más modernos y rápidos."', correct: false },
      { t: '"Le mando una comparativa."', correct: false },
    ],
  },
  {
    obj: '"Mándame la información y lo reviso."',
    options: [
      { t: '"Claro. Para que sea útil, ¿cuál es su prioridad número uno?"', correct: true },
      { t: '"Le envío todo ahora mismo."', correct: false },
      { t: '"¿Cuándo lo revisaría?"', correct: false },
    ],
  },
]

const TOTAL = rounds.length
const ROUND_TIME = 5.0

const idx = ref(0)
const you = ref(0)
const rival = ref(0)
const remaining = ref(ROUND_TIME)
const phase = ref<'play' | 'reveal'>('play')
const opts = ref<Opt[]>([])
const yourPick = ref<number | null>(null)
const yourElapsed = ref(0)
const rivalAt = ref(2)
const rivalDone = ref(false)
const winner = ref<'you' | 'rival' | null>(null)

let iv: ReturnType<typeof setInterval> | undefined
let advance: ReturnType<typeof setTimeout> | undefined

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const setupRound = () => {
  opts.value = shuffle(rounds[idx.value].options.map((o) => ({ ...o })))
  remaining.value = ROUND_TIME
  phase.value = 'play'
  yourPick.value = null
  yourElapsed.value = 0
  rivalDone.value = false
  winner.value = null
  rivalAt.value = +(1.4 + Math.random() * 2.2).toFixed(1) // 1.4 – 3.6 s
  startTimer()
}

const startTimer = () => {
  clearInterval(iv)
  iv = setInterval(() => {
    if (phase.value !== 'play') return
    remaining.value = Math.max(0, +(remaining.value - 0.1).toFixed(1))
    const elapsed = +(ROUND_TIME - remaining.value).toFixed(1)
    if (!rivalDone.value && elapsed >= rivalAt.value) rivalDone.value = true
    if (remaining.value <= 0) timeout()
  }, 100)
}

const pick = (i: number) => {
  if (phase.value !== 'play') return
  yourPick.value = i
  yourElapsed.value = +(ROUND_TIME - remaining.value).toFixed(1)
  const ok = opts.value[i].correct
  if (ok && (!rivalDone.value || yourElapsed.value <= rivalAt.value)) {
    winner.value = 'you'
    you.value++
  } else {
    winner.value = 'rival'
    rival.value++
    rivalDone.value = true
  }
  endRound()
}

const timeout = () => {
  yourPick.value = null
  winner.value = 'rival'
  rival.value++
  rivalDone.value = true
  endRound()
}

const endRound = () => {
  clearInterval(iv)
  phase.value = 'reveal'
  advance = setTimeout(() => {
    if (idx.value < TOTAL - 1) {
      idx.value++
      setupRound()
    } else {
      navigateTo('/result?next=/route')
    }
  }, 1600)
}

onMounted(setupRound)
onBeforeUnmount(() => {
  clearInterval(iv)
  clearTimeout(advance)
})

const reloj = computed(() => `0:0${Math.ceil(remaining.value)}`)
const verdict = computed(() => {
  if (winner.value === 'you') return '⚡ ¡Round tuya!'
  if (yourPick.value !== null && !opts.value[yourPick.value]?.correct) return 'Fallaste · ronda para Diego'
  if (yourPick.value !== null) return 'Diego fue más rápido'
  return 'Se acabó el tiempo · ronda para Diego'
})
</script>

<template>
  <div class="ej">
    <div class="card">
      <!-- marcador -->
      <header class="bar">
        <div class="pl pl--you">
          <div class="pl__av pl__av--you">AT</div>
          <span class="pl__score pl__score--you">{{ you }}</span>
        </div>
        <div class="bar__mid">SPEED DUEL · MISMA OBJECIÓN, GANA EL MÁS RÁPIDO · {{ idx + 1 }}/{{ TOTAL }}</div>
        <div class="pl pl--riv">
          <span class="pl__score pl__score--riv">{{ rival }}</span>
          <div class="pl__av pl__av--riv">DM</div>
        </div>
      </header>

      <div class="arena">
        <div class="stage">
          <div class="timer" :class="{ 'timer--low': remaining <= 2 && phase === 'play', 'timer--done': phase === 'reveal' }">
            {{ reloj }}
          </div>

          <div class="quote">{{ rounds[idx].obj }}</div>

          <div class="opts">
            <button
              v-for="(o, i) in opts"
              :key="o.t"
              class="opt"
              :class="{
                'opt--correct': phase === 'reveal' && o.correct,
                'opt--wrong': phase === 'reveal' && yourPick === i && !o.correct,
                'opt--dim': phase === 'reveal' && !o.correct && yourPick !== i,
              }"
              :disabled="phase === 'reveal'"
              @click="pick(i)"
            >
              {{ o.t }}
            </button>
          </div>

          <!-- duelists status -->
          <div v-if="phase === 'play'" class="pills">
            <div class="tag tag--you">
              <div class="tag__av tag__av--you">AT</div>
              <span>Tú · respondiendo…</span>
            </div>
            <div class="tag tag--riv" :class="{ 'tag--riv-on': rivalDone }">
              <div class="tag__av tag__av--riv">DM</div>
              <span>Diego · {{ rivalDone ? `✓ contestó (${rivalAt}s)` : 'pensando…' }}</span>
            </div>
          </div>

          <!-- round verdict -->
          <div v-else class="verdict" :class="winner === 'you' ? 'verdict--you' : 'verdict--riv'">
            <div class="verdict__t">{{ verdict }}</div>
            <div class="verdict__meta">
              <span>Tú: {{ yourPick !== null ? `${yourElapsed}s` : '—' }}</span>
              <span>Diego: {{ rivalDone ? `${rivalAt}s` : '—' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
    height: 880px;
    max-height: 88vh;
    min-height: 0;
    border: 1px solid var(--ink);
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}

/* marcador */
.bar {
  height: 74px;
  flex: 0 0 auto;
  border-bottom: 1px solid #2a2e2c;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}
@media (min-width: 900px) {
  .bar {
    padding: 0 40px;
  }
}
.bar__mid {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  color: #7a837e;
  text-transform: uppercase;
  text-align: center;
}
.pl {
  display: flex;
  align-items: center;
  gap: 12px;
}
.pl__av {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex: 0 0 auto;
}
.pl__av--you {
  background: var(--green);
  color: #fff;
}
.pl__av--riv {
  background: #3a3550;
  color: #fff;
}
.pl__score {
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
}
.pl__score--you {
  color: var(--green);
}
.pl__score--riv {
  color: #b7a6e8;
}

/* arena */
.arena {
  flex: 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}
.stage {
  width: 820px;
  max-width: 100%;
  text-align: center;
}
.timer {
  font-family: var(--font-mono);
  font-size: 52px;
  font-weight: 600;
  color: #c79a2e;
  transition: color 0.15s ease;
}
.timer--low {
  color: #e05a45;
  animation: sd-pulse 0.8s ease-in-out infinite;
}
.timer--done {
  color: #7a837e;
}
@keyframes sd-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.quote {
  background: #20241f;
  border-left: 3px solid #c79a2e;
  padding: 22px 26px;
  font-family: var(--font-serif);
  font-size: 30px;
  line-height: 1.3;
  margin: 22px 0 26px;
  text-align: left;
}
.opts {
  display: flex;
  gap: 16px;
}
.opt {
  flex: 1;
  background: #20241f;
  border: 1px solid #33382f;
  padding: 20px;
  font-size: 15px;
  line-height: 1.45;
  color: #c4cbc6;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  transition: border-color 0.12s ease, background 0.12s ease, opacity 0.2s ease;
}
.opt:hover:not(:disabled) {
  border-color: var(--green-sage);
  color: #fff;
}
.opt:disabled {
  cursor: default;
}
.opt--correct {
  background: #14231b;
  border: 2px solid #2fb17e;
  color: #fff;
  font-weight: 600;
}
.opt--wrong {
  background: #2a1a17;
  border: 2px solid #e05a45;
  color: #f0c4bc;
}
.opt--dim {
  opacity: 0.4;
}

/* estado de duelistas */
.pills {
  display: flex;
  gap: 16px;
  margin-top: 26px;
  justify-content: center;
}
.tag {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  font-size: 13px;
}
.tag--you {
  background: #14231b;
  border: 1px solid #2fb17e;
  color: #7fd3ac;
}
.tag--riv {
  background: #241f2e;
  border: 1px solid #4a4368;
  color: #b7a6e8;
}
.tag__av {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  flex: 0 0 auto;
  color: #fff;
}
.tag__av--you {
  background: var(--green);
}
.tag__av--riv {
  background: #3a3550;
}

/* verdict */
.verdict {
  margin-top: 26px;
  padding: 16px 22px;
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  animation: sd-in 0.2s ease;
}
@keyframes sd-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.verdict--you {
  background: #14231b;
  border: 1px solid #2fb17e;
}
.verdict--riv {
  background: #241f2e;
  border: 1px solid #4a4368;
}
.verdict__t {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}
.verdict--you .verdict__t {
  color: #7fd3ac;
}
.verdict--riv .verdict__t {
  color: #b7a6e8;
}
.verdict__meta {
  display: flex;
  gap: 20px;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #7a837e;
  letter-spacing: 0.06em;
}

/* responsive */
@media (max-width: 899px) {
  .arena {
    padding: 24px 18px;
    align-items: flex-start;
  }
  .timer {
    font-size: 40px;
  }
  .quote {
    font-size: 20px;
    padding: 16px 18px;
  }
  .opts {
    flex-direction: column;
  }
  .bar__mid {
    font-size: 9px;
  }
  .pills {
    flex-direction: column;
  }
}
</style>
