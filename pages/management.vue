<script setup lang="ts">
// 61 · Exercise builder · chat with client + options (functional).
// Manager tool: build a dialogue (client turns) with scored answer options.
// Canvas (left) reflects live what you edit in the inspector (right).
const exerciseTypes = [
  'Chat · elegir respuesta',
  'Roleplay en vivo',
  'Detectar el error',
  'Rellenar el hueco',
  'Emparejar',
]
const activeType = ref('Chat · elegir respuesta')

const persona = reactive({
  ini: 'RM',
  name: 'Roberto Méndez',
  desc: 'Director de TI · escéptico · objeción de precio',
})

type Role = 'correct' | 'distractor'
type Option = { id: number; text: string; role: Role; pts: number; feedback: string }
type Turn = { id: number; clientMsg: string; options: Option[] }

let uid = 1
const nid = () => uid++
const turns = reactive<Turn[]>([
  {
    id: nid(),
    clientMsg: 'Su herramienta está más cara que la que usamos hoy. No veo por qué cambiar.',
    options: [
      { id: nid(), text: '¿Cuánto le cuesta hoy resolver un ticket? Veamos el ahorro real.', role: 'correct', pts: 10, feedback: 'Reencuadras precio como valor. 👏' },
      { id: nid(), text: 'Puedo hacerle un descuento si cierra hoy.', role: 'distractor', pts: 0, feedback: 'Bajar precio enseña a regatear.' },
      { id: nid(), text: 'Somos más caros porque somos mejores.', role: 'distractor', pts: -5, feedback: '' },
    ],
  },
  {
    id: nid(),
    clientMsg: 'Mmm, tiene sentido. ¿Pero cuánto tardan en implementar?',
    options: [
      { id: nid(), text: 'Una semana, con nuestro equipo de onboarding acompañando.', role: 'correct', pts: 10, feedback: '' },
      { id: nid(), text: 'Depende de varios factores, le aviso luego.', role: 'distractor', pts: 0, feedback: '' },
      { id: nid(), text: 'La verdad, la implementación no es rápida.', role: 'distractor', pts: -5, feedback: '' },
    ],
  },
])

const selId = ref(turns[0].id)
const sel = computed(() => turns.find((t) => t.id === selId.value) ?? turns[0])
const idxSel = computed(() => turns.findIndex((t) => t.id === selId.value) + 1)
const branchOn = ref(false)

const selectTurn = (id: number) => (selId.value = id)

const markCorrect = (turn: Turn, opId: number) => {
  turn.options.forEach((o) => {
    if (o.id === opId) {
      o.role = 'correct'
      if (o.pts <= 0) o.pts = 10
    } else if (o.role === 'correct') {
      o.role = 'distractor'
      o.pts = 0
    }
  })
}

const addOption = (turn: Turn) => {
  turn.options.push({ id: nid(), text: 'Nueva respuesta…', role: 'distractor', pts: 0, feedback: '' })
}
const delOption = (turn: Turn, opId: number) => {
  const i = turn.options.findIndex((o) => o.id === opId)
  if (i >= 0 && turn.options.length > 2) turn.options.splice(i, 1)
}

const addTurn = () => {
  const t: Turn = {
    id: nid(),
    clientMsg: 'Escribe aquí lo que dice el cliente…',
    options: [
      { id: nid(), text: 'Respuesta correcta…', role: 'correct', pts: 10, feedback: '' },
      { id: nid(), text: 'Distractor…', role: 'distractor', pts: 0, feedback: '' },
    ],
  }
  turns.push(t)
  selId.value = t.id
}
const delTurn = (id: number) => {
  if (turns.length <= 1) return
  const i = turns.findIndex((t) => t.id === id)
  turns.splice(i, 1)
  if (selId.value === id) selId.value = turns[Math.max(0, i - 1)].id
}

/* ======================================================================
 * Builder mode: 'simple' (chat + options) or 'branches' (verdicts + branches)
 * ==================================================================== */
const mode = ref<'simple' | 'branches'>('simple')
const modes = [
  { label: 'Chat + opciones', value: 'simple' },
  { label: 'Diálogo con ramas', value: 'branches' },
]

// --- 61 (variant) · dialogue with client, options and branches ---
const personality = reactive([
  { t: 'Escéptico', on: true },
  { t: 'Amable', on: false },
  { t: 'Apurado', on: false },
  { t: 'Analítico', on: false },
  { t: 'Ocupado', on: false },
])
const objection = ref('Precio alto vs. competidor')

type Verdict = 'best' | 'acceptable' | 'bad'
type BranchOption = { id: number; text: string; verdict: Verdict; pts: number; goesTo: string; feedback: string }
type BranchTurn = { id: number; clientMsg: string; options: BranchOption[] }

const branchTurns = reactive<BranchTurn[]>([
  {
    id: nid(),
    clientMsg: 'Su herramienta cuesta el doble que la que ya usamos. ¿Por qué debería pagar más?',
    options: [
      { id: nid(), text: '¿Comparado con qué exactamente? Veamos qué incluye cada plan y dónde está el ahorro real.', verdict: 'best', pts: 10, goesTo: 'Turno 2', feedback: 'Reencuadras el precio como valor en vez de discutirlo. El cliente baja la guardia.' },
      { id: nid(), text: 'Entiendo. ¿Qué es lo más importante para usted en una herramienta así?', verdict: 'acceptable', pts: 4, goesTo: 'Turno 2', feedback: 'Descubres necesidades, pero no atacas la objeción de precio.' },
      { id: nid(), text: 'Sí, somos más caros, pero también somos mejores.', verdict: 'bad', pts: 0, goesTo: 'Pierde', feedback: 'Afirmación vacía; invita a discutir en vez de demostrar.' },
    ],
  },
  {
    id: nid(),
    clientMsg: 'De acuerdo, muéstreme ese ahorro…',
    options: [
      { id: nid(), text: 'Con su volumen actual de tickets, recupera la diferencia en ~2 meses. Le enseño el cálculo.', verdict: 'best', pts: 10, goesTo: 'Pierde', feedback: 'Cuantificas el ahorro. Cierras con datos.' },
      { id: nid(), text: 'Confíe en mí, sale ganando.', verdict: 'bad', pts: 0, goesTo: 'Pierde', feedback: 'Pides fe, no muestras evidencia.' },
    ],
  },
])
const branchSelId = ref(branchTurns[0].options[0].id)
const firstBranchTurn = computed(() => branchTurns[0])
const opSel = computed<BranchOption>(() => {
  for (const t of branchTurns) {
    const o = t.options.find((x) => x.id === branchSelId.value)
    if (o) return o
  }
  return branchTurns[0].options[0]
})
const destinations = computed(() => [...branchTurns.map((_, i) => `Turno ${i + 1}`), 'Pierde'])
const vPts: Record<Verdict, number> = { best: 10, acceptable: 4, bad: 0 }

const toggleTrait = (r: { on: boolean }) => (r.on = !r.on)
const selectOption = (id: number) => (branchSelId.value = id)
const setVerdict = (o: BranchOption, v: Verdict) => {
  o.verdict = v
  o.pts = vPts[v]
}
const addBranchOption = (t: BranchTurn) => {
  const o: BranchOption = { id: nid(), text: 'Nueva respuesta…', verdict: 'acceptable', pts: 4, goesTo: 'Pierde', feedback: '' }
  t.options.push(o)
  branchSelId.value = o.id
}
const addBranchTurn = () => {
  branchTurns.push({
    id: nid(),
    clientMsg: 'Escribe el siguiente turno del cliente…',
    options: [
      { id: nid(), text: 'Respuesta ideal…', verdict: 'best', pts: 10, goesTo: 'Pierde', feedback: '' },
      { id: nid(), text: 'Distractor…', verdict: 'bad', pts: 0, goesTo: 'Pierde', feedback: '' },
    ],
  })
}
</script>

<template>
  <AppTopBar eyebrow="Rutas y contenido · nuevo ejercicio" title="Constructor de ejercicio">
    <template #actions>
      <button class="btn btn-ghost"><AppIcon name="visibility" :size="16" />Previsualizar</button>
      <button class="btn btn-primary"><AppIcon name="save" :size="16" />Guardar ejercicio</button>
    </template>
  </AppTopBar>

  <div class="mwrap">
    <AppSubnav v-model="mode" :items="modes" />

    <div class="mview">
      <!-- ============ SIMPLE MODE (chat + options) ============ -->
      <template v-if="mode === 'simple'">
      <!-- exercise type selector -->
      <div class="types">
    <button
      v-for="t in exerciseTypes"
      :key="t"
      class="type"
      :class="{ 'type--on': activeType === t }"
      @click="activeType = t"
    >
      {{ t }}
    </button>
  </div>

  <!-- CHAT · choose answer (functional) -->
  <div v-if="activeType === 'Chat · elegir respuesta'" class="mgmt">
    <!-- CANVAS -->
    <div class="canvas">
      <div class="persona">
        <div class="persona__av">{{ persona.ini }}</div>
        <div class="persona__meta">
          <div class="persona__name">Cliente: {{ persona.name }}</div>
          <div class="persona__desc">{{ persona.desc }}</div>
        </div>
        <button class="linkbtn">Editar cliente</button>
      </div>

      <div class="mono-k">Diálogo · {{ turns.length }} {{ turns.length === 1 ? 'turno' : 'turnos' }}</div>

      <div class="turns">
        <button
          v-for="(t, i) in turns"
          :key="t.id"
          class="turn"
          :class="{ 'turn--on': selId === t.id }"
          @click="selectTurn(t.id)"
        >
          <div class="turn__head">
            <span class="turn__lbl" :class="{ 'turn__lbl--on': selId === t.id }">
              Turno {{ i + 1 }}<template v-if="selId === t.id"> · editando</template>
            </span>
            <AppIcon
              v-if="turns.length > 1"
              name="delete"
              :size="15"
              class="turn__del"
              @click.stop="delTurn(t.id)"
            />
          </div>

          <div class="cline">
            <div class="cline__av">{{ persona.ini }}</div>
            <div class="cline__bubble">"{{ t.clientMsg }}"</div>
          </div>

          <div class="mono-s">Opciones de respuesta · {{ t.options.length }}</div>
          <div class="opts">
            <div
              v-for="o in t.options"
              :key="o.id"
              class="opt"
              :class="{ 'opt--correct': o.role === 'correct' }"
            >
              <span class="opt__dot" :class="{ 'opt__dot--on': o.role === 'correct' }">
                <AppIcon v-if="o.role === 'correct'" name="check" :size="12" />
              </span>
              <span class="opt__txt">"{{ o.text }}"</span>
              <span class="opt__pts" :class="{ 'opt__pts--pos': o.pts > 0, 'opt__pts--neg': o.pts < 0 }">
                {{ o.pts > 0 ? '+' : '' }}{{ o.pts }}
              </span>
            </div>
            <div class="addline" @click.stop="addOption(t)"><AppIcon name="add" :size="15" />Agregar opción</div>
          </div>
        </button>

        <div class="addturn" @click="addTurn()">
          <AppIcon name="add" :size="16" />Agregar turno del cliente
        </div>
      </div>
    </div>

    <!-- INSPECTOR -->
    <aside class="insp">
      <div class="insp__head">Editar turno {{ idxSel }}</div>
      <div class="insp__body">
        <div>
          <div class="mono-k">Mensaje del cliente</div>
          <textarea v-model="sel.clientMsg" class="ta" rows="3" />
        </div>

        <div class="insp__opts">
          <div class="insp__optshead">
            <span class="mono-k">Opciones</span>
            <button class="linkbtn" @click="addOption(sel)"><AppIcon name="add" :size="14" />Añadir</button>
          </div>

          <div
            v-for="o in sel.options"
            :key="o.id"
            class="oedit"
            :class="{ 'oedit--correct': o.role === 'correct' }"
          >
            <div class="oedit__row">
              <button
                class="oedit__mark"
                :class="{ 'oedit__mark--on': o.role === 'correct' }"
                title="Marcar como correcta"
                @click="markCorrect(sel, o.id)"
              >
                <AppIcon v-if="o.role === 'correct'" name="check" :size="12" />
              </button>
              <span class="oedit__role" :class="{ 'oedit__role--on': o.role === 'correct' }">
                {{ o.role === 'correct' ? 'Correcta' : 'Distractor' }}
              </span>
              <div class="oedit__pts">
                <input v-model.number="o.pts" type="number" class="ptsin" />
                <span class="ptsin__lbl">pts</span>
              </div>
              <AppIcon
                v-if="sel.options.length > 2"
                name="delete"
                :size="14"
                class="oedit__del"
                @click="delOption(sel, o.id)"
              />
            </div>
            <input v-model="o.text" class="in" placeholder="Texto de la respuesta" />
            <input v-model="o.feedback" class="in in--sub" placeholder="Feedback (opcional)" />
          </div>
        </div>

        <div class="branch">
          <div class="branch__row">
            <span class="branch__t">Ramificar por respuesta</span>
            <button class="switch" :class="{ 'switch--on': branchOn }" @click="branchOn = !branchOn">
              <span class="switch__dot" />
            </button>
          </div>
          <div class="branch__d">Actívalo para que cada opción lleve a un turno distinto del cliente.</div>
        </div>
      </div>
    </aside>
  </div>

  <!-- other types · placeholder -->
  <div v-else class="soon">
    <div class="soon__icon"><AppIcon name="construction" :size="30" /></div>
    <div class="soon__t">{{ activeType }}</div>
    <div class="soon__d">Este tipo de constructor llegará pronto. Por ahora usa «Chat · elegir respuesta».</div>
  </div>
      </template>

      <!-- ============ BRANCHES MODE (dialogue with client, options and branches) ============ -->
      <div v-else class="rmz">
    <!-- client rail -->
    <div class="prail">
      <div class="mono-k">El cliente</div>
      <div class="prail__id">
        <div class="prail__av"><AppIcon name="person" :size="26" /></div>
        <div class="prail__name">Roberto · Dir. TI</div>
      </div>
      <div>
        <div class="prail__lbl">Personalidad</div>
        <div class="tags">
          <button
            v-for="r in personality"
            :key="r.t"
            class="tag"
            :class="{ 'tag--on': r.on }"
            @click="toggleTrait(r)"
          >
            {{ r.t }}
          </button>
        </div>
      </div>
      <div>
        <div class="prail__lbl">Objeción principal</div>
        <input v-model="objection" class="in" />
      </div>
      <div class="prail__note">La personality ajusta el tono de las respuestas de la IA en el roleplay.</div>
    </div>

    <!-- flow canvas -->
    <div class="flow">
      <div class="mono-k">Flujo del diálogo · {{ branchTurns.length }} {{ branchTurns.length === 1 ? 'turno' : 'turnos' }}</div>

      <div class="flow__scroll">
        <template v-for="(t, ti) in branchTurns" :key="t.id">
          <!-- client turn -->
          <div class="cturn">
            <div class="cturn__av"><AppIcon name="person" :size="16" /></div>
            <div class="cturn__box">
              <div class="mono-s">Turno {{ ti + 1 }} · cliente dice</div>
              <input v-model="t.clientMsg" class="cturn__in" />
            </div>
          </div>

          <!-- options with verdict + branch -->
          <div class="ramaopts">
            <button
              v-for="o in t.options"
              :key="o.id"
              class="ropt"
              :class="{ 'ropt--on': branchSelId === o.id, [`ropt--${o.verdict}`]: true }"
              @click="selectOption(o.id)"
            >
              <span class="ropt__badge" :class="`ropt__badge--${o.verdict}`">
                {{ o.verdict === 'best' ? 'MEJOR' : o.verdict === 'acceptable' ? 'ACEPTABLE' : 'MALA' }} ·{{ o.pts > 0 ? '+' : '' }}{{ o.pts }}
              </span>
              <span class="ropt__txt">"{{ o.text }}"</span>
              <span class="ropt__to" :class="{ 'ropt__to--lose': o.goesTo === 'Pierde' }">
                <AppIcon name="arrow_forward" :size="12" />{{ o.goesTo === 'Pierde' ? 'pierde' : o.goesTo.toLowerCase() }}
              </span>
            </button>
            <div class="addline" @click="addBranchOption(t)"><AppIcon name="add" :size="15" />Agregar opción de respuesta</div>
          </div>
        </template>

        <div class="flow__acts">
          <div class="addline addline--inline" @click="addBranchTurn()"><AppIcon name="add" :size="15" />Agregar turno del cliente</div>
        </div>
      </div>
    </div>

    <!-- option inspector -->
    <aside class="rinsp">
      <div class="rinsp__head">
        <span class="mono-k">Opción seleccionada</span>
      </div>
      <div class="rinsp__body">
        <div>
          <div class="prail__lbl">Texto de la respuesta</div>
          <textarea v-model="opSel.text" class="ta" rows="3" />
        </div>
        <div>
          <div class="prail__lbl">Verdict</div>
          <div class="verseg">
            <button class="verseg__b" :class="{ 'verseg__b--best': opSel.verdict === 'best' }" @click="setVerdict(opSel, 'best')">Mejor</button>
            <button class="verseg__b" :class="{ 'verseg__b--acceptable': opSel.verdict === 'acceptable' }" @click="setVerdict(opSel, 'acceptable')">Aceptable</button>
            <button class="verseg__b" :class="{ 'verseg__b--bad': opSel.verdict === 'bad' }" @click="setVerdict(opSel, 'bad')">Mala</button>
          </div>
        </div>
        <div class="rinsp__two">
          <div>
            <div class="prail__lbl">Puntos</div>
            <input v-model.number="opSel.pts" type="number" class="in in--strong" />
          </div>
          <div>
            <div class="prail__lbl">Lleva a</div>
            <select v-model="opSel.goesTo" class="in">
              <option v-for="d in destinations" :key="d" :value="d">{{ d }}</option>
            </select>
          </div>
        </div>
        <div>
          <div class="prail__lbl">Feedback al elegirla</div>
          <textarea v-model="opSel.feedback" class="ta" rows="3" />
        </div>
        <div class="prail__note">Cada opción puede llevar a un turno distinto — así construyes una conversación ramificada, no un solo chat.</div>
      </div>
    </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* layout: mode sidebar + view */
.mwrap {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.mview {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* type selector */
.types {
  display: flex;
  gap: 8px;
  padding: 14px 28px;
  border-bottom: 1px solid var(--border);
  background: #fff;
  flex: 0 0 auto;
  overflow-x: auto;
}
.type {
  font-size: 12px;
  font-weight: 600;
  padding: 8px 14px;
  background: #fff;
  border: 1px solid var(--border);
  color: var(--text-soft);
  cursor: pointer;
  font-family: var(--font-sans);
  white-space: nowrap;
}
.type:hover {
  color: var(--text);
}
.type--on {
  background: var(--ink);
  color: #fff;
  border-color: var(--ink);
}

/* layout canvas + inspector */
.mgmt {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.mono-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.mono-s {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-faint);
}

/* CANVAS */
.canvas {
  flex: 1;
  overflow: auto;
  padding: 24px 28px;
  background: var(--paper-2);
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.persona {
  background: #fff;
  border: 1px solid var(--border);
  border-left: 3px solid var(--ink);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.persona__av {
  width: 42px;
  height: 42px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 600;
  flex: 0 0 auto;
}
.persona__meta {
  flex: 1;
  min-width: 0;
}
.persona__name {
  font-size: 14px;
  font-weight: 600;
}
.persona__desc {
  font-size: 11.5px;
  color: var(--text-faint);
}
.linkbtn {
  background: none;
  border: none;
  color: var(--green);
  font-weight: 600;
  font-size: 12px;
  cursor: pointer;
  font-family: var(--font-sans);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.turns {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.turn {
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 16px;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
  width: 100%;
}
.turn--on {
  border: 2px solid var(--green);
}
.turn__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.turn__lbl {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.turn__lbl--on {
  color: var(--green);
}
.turn__del {
  color: var(--border-strong);
  cursor: pointer;
}
.turn__del:hover {
  color: var(--danger);
}
.cline {
  display: flex;
  gap: 9px;
  align-items: flex-start;
}
.cline__av {
  width: 26px;
  height: 26px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 600;
  flex: 0 0 auto;
}
.cline__bubble {
  background: var(--paper-2);
  border-radius: 4px 12px 12px 12px;
  padding: 9px 12px;
  font-size: 13px;
  line-height: 1.45;
  flex: 1;
}
.opts {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 8px;
}
.opt {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1px solid var(--border);
  padding: 9px 11px;
}
.opt--correct {
  background: var(--green-wash);
  border-color: var(--green);
}
.opt__dot {
  width: 18px;
  height: 18px;
  border: 1.5px solid var(--border-strong);
  border-radius: 50%;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.opt__dot--on {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.opt__txt {
  flex: 1;
  font-size: 12.5px;
  color: var(--text);
}
.opt__pts {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-faint);
}
.opt__pts--pos {
  color: var(--green);
}
.opt__pts--neg {
  color: var(--danger);
}
.addline {
  border: 1px dashed var(--border-strong);
  color: var(--text-soft);
  font-size: 12px;
  padding: 8px 11px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.addline:hover {
  color: var(--green);
  border-color: var(--green);
}
.addturn {
  border: 1px dashed var(--border-strong);
  background: #fff;
  padding: 13px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--green);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.addturn:hover {
  background: var(--green-wash);
}

/* INSPECTOR */
.insp {
  width: 360px;
  flex: 0 0 auto;
  border-left: 1px solid var(--border);
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.insp__head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
  font-weight: 600;
}
.insp__body {
  flex: 1;
  overflow: auto;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.ta,
.in {
  width: 100%;
  border: 1px solid var(--border-strong);
  padding: 10px 12px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text);
  font-family: var(--font-sans);
  background: #fff;
  margin-top: 6px;
  resize: vertical;
}
.ta:focus,
.in:focus {
  outline: none;
  border-color: var(--green);
}
.insp__optshead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.oedit {
  border: 1px solid var(--border);
  padding: 11px 12px;
  margin-bottom: 9px;
}
.oedit--correct {
  border-color: var(--green);
  background: #f6fbf8;
}
.oedit__row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.oedit__mark {
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--border-strong);
  border-radius: 50%;
  flex: 0 0 auto;
  background: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  padding: 0;
}
.oedit__mark--on {
  background: var(--green);
  border-color: var(--green);
}
.oedit__role {
  font-size: 11px;
  color: var(--text-soft);
}
.oedit__role--on {
  color: var(--green);
  font-weight: 600;
}
.oedit__pts {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}
.ptsin {
  width: 48px;
  border: 1px solid var(--border);
  padding: 4px 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text);
  text-align: right;
}
.ptsin:focus {
  outline: none;
  border-color: var(--green);
}
.ptsin__lbl {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-faint);
}
.oedit__del {
  color: var(--border-strong);
  cursor: pointer;
}
.oedit__del:hover {
  color: var(--danger);
}
.in--sub {
  font-size: 11.5px;
  color: var(--text-soft);
  margin-top: 6px;
}
.branch {
  background: #f0f5f2;
  padding: 12px 14px;
}
.branch__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.branch__t {
  font-size: 12px;
  font-weight: 600;
}
.branch__d {
  font-size: 11px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 5px;
}

/* switch */
.switch {
  width: 42px;
  height: 24px;
  border-radius: 12px;
  background: var(--border-strong);
  position: relative;
  border: none;
  cursor: pointer;
  flex: 0 0 auto;
  transition: background 0.15s;
}
.switch--on {
  background: var(--green);
}
.switch__dot {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: left 0.15s;
}
.switch--on .switch__dot {
  left: 21px;
}

/* placeholder otros exerciseTypes */
.soon {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 10px;
  padding: 40px;
  color: var(--text-faint);
}
.soon__icon {
  color: var(--border-strong);
}
.soon__t {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--text);
}
.soon__d {
  font-size: 13px;
  max-width: 360px;
  line-height: 1.5;
}

/* ================= BRANCHES MODE ================= */
.rmz {
  flex: 1;
  overflow: hidden;
  display: flex;
}
/* client rail */
.prail {
  width: 220px;
  flex: 0 0 auto;
  border-right: 1px solid var(--border);
  background: #fff;
  padding: 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: auto;
}
.prail__id {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.prail__av {
  width: 56px;
  height: 56px;
  background: var(--ink);
  color: var(--green-mint);
  display: flex;
  align-items: center;
  justify-content: center;
}
.prail__name {
  border: 1px solid var(--border-strong);
  padding: 8px 10px;
  font-size: 12.5px;
  width: 100%;
  text-align: center;
}
.prail__lbl {
  font-size: 11px;
  color: var(--text-faint);
  margin-bottom: 6px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tag {
  font-size: 11px;
  border: 1px solid var(--border-2);
  color: var(--text-soft);
  padding: 5px 9px;
  background: #fff;
  cursor: pointer;
  font-family: var(--font-sans);
}
.tag--on {
  background: var(--ink);
  color: #fff;
  border-color: var(--ink);
}
.prail__note {
  margin-top: auto;
  background: #f0f5f2;
  padding: 10px 12px;
  font-size: 11px;
  line-height: 1.5;
  color: #2e5647;
}

/* flow canvas */
.flow {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  padding: 24px 28px;
  background: #f6f7f4;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.flow__scroll {
  flex: 1;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.cturn {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.cturn__av {
  width: 34px;
  height: 34px;
  background: var(--ink);
  color: var(--green-mint);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.cturn__box {
  flex: 1;
  background: #fff;
  border: 1px solid var(--border);
  border-left: 3px solid var(--ink);
  padding: 12px 15px;
  max-width: 70%;
}
.cturn__in {
  width: 100%;
  border: none;
  outline: none;
  font-size: 14px;
  line-height: 1.5;
  color: #26302b;
  font-family: var(--font-sans);
  margin-top: 5px;
  background: none;
}
.cturn__in:focus {
  border-bottom: 1px solid var(--green);
}
.ramaopts {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-left: 46px;
}
.ropt {
  background: #fff;
  border: 1px solid var(--border);
  padding: 12px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  width: 100%;
}
.ropt--on {
  box-shadow: 0 0 0 2px var(--green) inset;
  border-color: var(--green);
}
.ropt__badge {
  font-family: var(--font-mono);
  font-size: 9px;
  padding: 3px 8px;
  flex: 0 0 auto;
  white-space: nowrap;
}
.ropt__badge--best {
  background: var(--green);
  color: #fff;
}
.ropt__badge--acceptable {
  background: var(--warn-wash);
  color: var(--warn);
}
.ropt__badge--bad {
  background: var(--danger-wash);
  color: var(--danger-deep);
}
.ropt__txt {
  flex: 1;
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--text);
}
.ropt__to {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--green);
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.ropt__to--lose {
  color: var(--danger);
}
.addline--inline {
  display: inline-flex;
}
.flow__acts {
  display: flex;
  gap: 10px;
  padding-left: 46px;
}

/* inspector ramas */
.rinsp {
  width: 300px;
  flex: 0 0 auto;
  border-left: 1px solid var(--border);
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.rinsp__head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
}
.rinsp__body {
  flex: 1;
  overflow: auto;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rinsp__two {
  display: flex;
  gap: 12px;
}
.rinsp__two > div {
  flex: 1;
}
.in--strong {
  font-family: var(--font-mono);
  font-weight: 600;
}
.verseg {
  display: flex;
  gap: 6px;
}
.verseg__b {
  flex: 1;
  text-align: center;
  font-size: 11.5px;
  font-weight: 600;
  padding: 8px 4px;
  background: #fff;
  border: 1px solid var(--border-2);
  color: var(--text-soft);
  cursor: pointer;
  font-family: var(--font-sans);
}
.verseg__b--best {
  background: var(--green);
  color: #fff;
  border-color: var(--green);
}
.verseg__b--acceptable {
  background: var(--warn-strong);
  color: #fff;
  border-color: var(--warn-strong);
}
.verseg__b--bad {
  background: var(--danger);
  color: #fff;
  border-color: var(--danger);
}
select.in {
  cursor: pointer;
}

/* responsive */
@media (max-width: 899px) {
  .mwrap {
    flex-direction: column;
    overflow: auto;
  }
  .mgmt,
  .rmz {
    flex-direction: column;
    overflow: auto;
  }
  .insp,
  .rinsp {
    width: auto;
    border-left: none;
    border-top: 1px solid var(--border);
  }
  .prail {
    width: auto;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
  .cturn__box {
    max-width: 100%;
  }
  .ramaopts,
  .flow__acts {
    padding-left: 0;
  }
}
</style>
