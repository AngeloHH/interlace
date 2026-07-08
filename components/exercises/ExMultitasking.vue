<script setup lang="ts">
// 24 · Live multitasking · console (branches + clock).
// Like exercise 1 (choose answer) but with several clients at once.
type Opt = { t: string; hint: string; tone: 'ok' | 'warn' | 'bad' }
type Convo = {
  id: string; ini: string; name: string; status: string; tone: 'ok' | 'warn' | 'bad'
  prog: number; header: string; msg: string; options: Opt[]; done: boolean
  reply?: string
}

const convos = reactive<Convo[]>([
  {
    id: 'bs', ini: 'BS', name: 'Beltran SA', status: 'tu turno · paciencia alta', tone: 'ok', prog: 80,
    header: 'Quiere agendar demo · paciencia alta',
    msg: '"Genial la propuesta. Me interesa la demo, ¿la hacemos esta semana o la próxima?"',
    options: [
      { t: '"Hoy mismo si quiere, tengo un espacio a las 4."', hint: '→ cierra ahora · +combo', tone: 'ok' },
      { t: '"Claro, ¿qué día le acomoda mejor?"', hint: '→ se alarga', tone: 'warn' },
      { t: '"Le mando un correo con horarios disponibles."', hint: '→ enfría el hilo', tone: 'bad' },
    ],
    done: false,
  },
  {
    id: 'nl', ini: 'NL', name: 'Nordic Ltd 🔥', status: 'se enfría · ¡salta!', tone: 'bad', prog: 20,
    header: 'Objeción de precio · se enfría',
    msg: '"La verdad lo veo caro para lo que ofrecen. No sé si tenga sentido."',
    options: [
      { t: '"¿Qué parte del precio es el obstáculo — el monto o el momento?"', hint: '→ reencuadra · +combo', tone: 'ok' },
      { t: '"Puedo ver si hay algún descuento disponible."', hint: '→ regala margen', tone: 'warn' },
      { t: '"Entiendo, le escribo la próxima semana."', hint: '→ pierde el hilo', tone: 'bad' },
    ],
    done: false,
  },
  {
    id: 'ac', ini: 'AC', name: 'Acme Corp', status: 'esperando', tone: 'warn', prog: 45,
    header: 'Pidió más info · esperando',
    msg: '"¿Me pasas un caso de éxito parecido a mi industria?"',
    options: [
      { t: '"Claro, te comparto el de una fintech como ustedes."', hint: '→ genera confianza · +combo', tone: 'ok' },
      { t: '"Tengo varios, ¿cuál prefieres?"', hint: '→ se alarga', tone: 'warn' },
      { t: '"Están todos en nuestra web."', hint: '→ lo dejas solo', tone: 'bad' },
    ],
    done: false,
  },
  {
    id: 'dg', ini: 'DG', name: 'Delta Group', status: 'esperando', tone: 'warn', prog: 55,
    header: 'Renovación · esperando',
    msg: '"Estamos evaluando si renovar o cambiar de proveedor."',
    options: [
      { t: '"¿Qué te haría quedarte sin dudarlo?"', hint: '→ descubre · +combo', tone: 'ok' },
      { t: '"Te preparo una comparativa contra la competencia."', hint: '→ se alarga', tone: 'warn' },
      { t: '"Te aviso cuando tengamos novedades."', hint: '→ enfría', tone: 'bad' },
    ],
    done: false,
  },
])

const activeId = ref('bs')
const active = computed(() => convos.find((c) => c.id === activeId.value)!)
const combo = ref(3)
const alive = computed(() => convos.filter((c) => !c.done).length)

const open = (c: Convo) => {
  if (!c.done) activeId.value = c.id
}
const respond = (c: Convo, o: Opt) => {
  if (c.done) return
  c.reply = o.t // shown as your bubble (opposite side)
  c.done = true
  combo.value = o.tone === 'ok' ? combo.value + 1 : 1
  // let your reply show, then jump to the next pending client
  setTimeout(() => {
    const next = convos.find((x) => !x.done)
    if (next) activeId.value = next.id
    else navigateTo('/result?next=/route')
  }, 950)
}

// clock (counts down from 1:12)
const secs = ref(72)
let iv: ReturnType<typeof setInterval>
onMounted(() => {
  iv = setInterval(() => secs.value > 0 && secs.value--, 1000)
})
onBeforeUnmount(() => clearInterval(iv))
const clock = computed(() => `${Math.floor(secs.value / 60)}:${String(secs.value % 60).padStart(2, '0')}`)

const barTone = (t: string) => (t === 'ok' ? '#7fb59f' : t === 'bad' ? '#e05a45' : '#c79a2e')
</script>

<template>
  <div class="ej">
    <div class="card">
      <header class="bar">
        <div class="bar__timer">
          <span class="bar__time">{{ clock }}</span>
          <span class="bar__lbl">Tiempo restante</span>
        </div>
        <div class="bar__lbl">{{ alive }} conversaciones vivas</div>
        <div class="bar__combo"><span class="bar__lbl2">Combo</span><span class="bar__x">x{{ combo }}</span></div>
      </header>

      <div class="body">
        <!-- conversation list -->
        <div class="convos">
          <div class="convos__h">Conversaciones</div>
          <button
            v-for="c in convos"
            :key="c.id"
            class="convo"
            :class="{ 'convo--active': c.id === activeId && !c.done, 'convo--bad': c.tone === 'bad' && !c.done, 'convo--done': c.done }"
            @click="open(c)"
          >
            <div class="convo__row">
              <div class="convo__avatar" :class="`convo__avatar--${c.tone}`">{{ c.done ? '✓' : c.ini }}</div>
              <div class="convo__meta">
                <div class="convo__name" :class="`convo__name--${c.tone}`">{{ c.name }}</div>
                <div class="convo__status" :class="`convo__status--${c.tone}`">{{ c.done ? 'resuelta' : c.status }}</div>
              </div>
            </div>
            <div class="convo__bar"><div class="convo__fill" :style="{ width: c.prog + '%', background: barTone(c.tone) }" /></div>
          </button>
          <div class="convos__alert">
            <span class="convos__dot" />Nordic se enfría en 8s
          </div>
        </div>

        <!-- active conversation -->
        <div class="active">
          <div class="active__head">
            <div class="active__avatar">{{ active.ini }}</div>
            <div>
              <div class="active__name">{{ active.name }}</div>
              <div class="active__sub">{{ active.header }}</div>
            </div>
          </div>

          <!-- bubble conversation (like exercise 1) -->
          <div class="chat">
            <div class="msg msg--in">
              <div class="avatar avatar--client">{{ active.ini }}</div>
              <div class="bubble">{{ active.msg }}</div>
            </div>
            <div v-if="active.reply" class="msg msg--out">
              <div class="bubble bubble--me">{{ active.reply }}</div>
              <div class="avatar avatar--me">Tú</div>
            </div>
          </div>

          <template v-if="!active.reply">
            <div class="active__label">Tu respuesta · cada una ramifica la charla</div>
            <div class="opts">
              <button v-for="o in active.options" :key="o.t" class="opt" @click="respond(active, o)">
                {{ o.t }}
              </button>
            </div>
          </template>

          <div class="active__foot">
            Responde en <span class="active__fast">&lt; 2s</span> para mantener el combo x{{ combo }}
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

/* header */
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
.bar__timer {
  display: flex;
  align-items: center;
  gap: 14px;
}
.bar__time {
  font-family: var(--font-mono);
  font-size: 32px;
  font-weight: 600;
}
.bar__lbl,
.bar__lbl2 {
  font-family: var(--font-mono);
  font-size: 12px;
  color: #7a837e;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.bar__combo {
  display: flex;
  align-items: center;
  gap: 10px;
}
.bar__lbl2 {
  color: var(--green-sage);
}
.bar__x {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  color: var(--green-sage);
}

/* body */
.body {
  flex: 1;
  overflow: hidden;
  display: flex;
}

/* conversation list */
.convos {
  width: 280px;
  flex: 0 0 auto;
  border-right: 1px solid #2a2e2c;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.convos__h {
  padding: 16px 20px 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #7a837e;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.convo {
  padding: 12px 16px;
  border: none;
  border-left: 3px solid transparent;
  background: none;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  width: 100%;
}
.convo--active {
  border-left-color: var(--green-sage);
  background: #1c2320;
}
.convo--bad {
  border-left-color: #e05a45;
}
.convo--done {
  opacity: 0.5;
}
.convo__row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.convo__avatar {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 12px;
  color: #fff;
  flex: 0 0 auto;
}
.convo__avatar--ok {
  background: var(--green);
}
.convo__avatar--bad {
  background: #3a2420;
  color: #ee8888;
}
.convo__avatar--warn {
  background: #2a2e2c;
  color: #9ba49f;
}
.convo__meta {
  flex: 1;
  min-width: 0;
}
.convo__name {
  font-size: 13px;
  font-weight: 600;
  color: #c4cbc6;
}
.convo__name--ok {
  color: #fff;
}
.convo__name--bad {
  color: #ee8888;
}
.convo__status {
  font-size: 10px;
  color: #9ba49f;
}
.convo__status--ok {
  color: var(--green-sage);
}
.convo__status--bad {
  color: #ee8888;
}
.convo__bar {
  height: 4px;
  background: #2a2e2c;
  margin-top: 9px;
}
.convo__fill {
  height: 100%;
}
.convos__alert {
  margin-top: auto;
  padding: 14px 20px;
  border-top: 1px solid #2a2e2c;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #ee8888;
  display: flex;
  align-items: center;
  gap: 8px;
}
.convos__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e05a45;
  flex: 0 0 auto;
  animation: mt-pulse 1.2s ease-in-out infinite;
}
@keyframes mt-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(224, 90, 69, 0.4); }
  50% { box-shadow: 0 0 0 5px rgba(224, 90, 69, 0); }
}

/* active conversation */
.active {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px 28px;
  overflow: auto;
  min-width: 0;
}
@media (min-width: 900px) {
  .active {
    padding: 28px 40px;
  }
}
.active__head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}
.active__avatar {
  width: 48px;
  height: 48px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 17px;
  flex: 0 0 auto;
}
.active__name {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
}
.active__sub {
  font-size: 12px;
  color: var(--green-sage);
}
/* bubble chat (same as exercise 1) */
.chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 4px;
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
  font-size: 13px;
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
.active__label {
  font-family: var(--font-mono);
  font-size: 11px;
  color: #7a837e;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 26px 0 12px;
}
.opts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.opt {
  background: #20241f;
  border: 1px solid #33382f;
  padding: 16px 18px;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
  color: #e8ece9;
  font-size: 14px;
  line-height: 1.45;
  transition: border-color 0.12s ease, background 0.12s ease;
}
.opt:hover {
  border-color: var(--green-sage);
}
.active__foot {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid #2a2e2c;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #7a837e;
}
.active__fast {
  color: var(--green-sage);
}

/* responsive */
@media (max-width: 899px) {
  .body {
    flex-direction: column;
  }
  .convos {
    width: auto;
    flex: 0 0 auto;
    border-right: none;
    border-bottom: 1px solid #2a2e2c;
    flex-direction: row;
    overflow-x: auto;
  }
  .convos__h,
  .convos__alert {
    display: none;
  }
  .convo {
    min-width: 180px;
    border-left: none;
    border-bottom: 3px solid transparent;
  }
  .convo--active {
    border-bottom-color: var(--green-sage);
  }
  .opts {
    grid-template-columns: 1fr;
  }
  .msg {
    max-width: 100%;
  }
}
</style>
