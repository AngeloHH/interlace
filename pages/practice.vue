<script setup lang="ts">
// Practica · two views per subtab:
//   · Objection library (#28) — list + detail
//   · Call preparer (#26) — checklist + guide with dialogues
const subtabs = ['Biblioteca de objeciones', 'Preparador de llamada', 'Banco de scripts']
const active = ref('Biblioteca de objeciones')
const eyebrows: Record<string, string> = {
  'Biblioteca de objeciones': 'Biblioteca',
  'Preparador de llamada': 'Preparador · Nordic Ltd · demo mañana 10:00',
  'Banco de scripts': 'Banco de scripts',
}
const titles: Record<string, string> = {
  'Biblioteca de objeciones': 'Objeciones',
  'Preparador de llamada': 'Prepara tu llamada',
  'Banco de scripts': 'Plantillas listas para usar',
}
const topEyebrow = computed(() => eyebrows[active.value])
const topTitle = computed(() => titles[active.value])

/* ===== #30 · script bank (list + detail, like objections) ===== */
type Script = { id: string; channel: string; ch: string; meta: string; title: string; tone: string; content: string; when: string }
const scripts: Script[] = [
  { id: 's1', channel: 'Texto · 2', tone: 'muted', ch: 'SMS', meta: '2 líneas', title: 'Primer contacto en frío', content: 'Hola {nombre}, vi que {gatillo}. Ayudamos a equipos como el tuyo a {beneficio}.\n¿Tienes 10 min esta semana para verlo?', when: 'Primer toque a un lead frío por mensaje.' },
  { id: 's2', channel: 'Texto · 2', tone: 'muted', ch: 'SMS', meta: '1 línea', title: 'Recordatorio de reunión', content: 'Hola {nombre}, te espero {día} a las {hora} para {tema}. ¿Sigue en pie?', when: '24 h antes de una reunión agendada.' },
  { id: 's3', channel: 'Email · 2', tone: 'green', ch: 'Email', meta: 'recomendado', title: 'Seguimiento tras demo', content: 'Asunto: Lo que vimos + siguiente paso\n\nHola {nombre}, gracias por tu tiempo hoy. Te dejo el cálculo del ahorro que revisamos.\n¿Avanzamos con {siguiente paso}?', when: 'El mismo día, tras una demo.' },
  { id: 's4', channel: 'Email · 2', tone: 'green', ch: 'Email', meta: '', title: 'Reactivar prospecto frío', content: 'Asunto: ¿Sigue siendo prioridad?\n\nHola {nombre}, hace un par de semanas hablamos de {tema}. ¿Lo retomamos o lo pauso por ahora?', when: 'Tras 2 semanas sin respuesta.' },
  { id: 's5', channel: 'Llamada · 2', tone: 'amber', ch: 'Llamada · audio', meta: '0:24', title: 'Apertura en frío · modelo', content: 'Gracias por contestar, {nombre}. Le robo 30 segundos: llamo porque {razón}. Si no le sirve, colgamos y no le molesto más. ¿Le parece?', when: 'Guion para abrir una llamada en frío.' },
  { id: 's6', channel: 'Llamada · 2', tone: 'amber', ch: 'Llamada · audio', meta: '0:31', title: 'Dejar buzón de voz', content: 'Hola {nombre}, soy {tú} de Cadencia. Le llamo por {razón}. Le escribo también por correo para que lo vea con calma. ¡Buen día!', when: 'Cuando no contestan la llamada.' },
  { id: 's7', channel: 'Voicemail · 2', tone: 'purple', ch: 'Buzón · audio', meta: '0:18', title: 'Buzón · primer intento', content: 'Hola {nombre}, soy {tú} de Cadencia. Le llamo por {razón}. Le dejo también un correo; si le interesa, respóndame por ahí. ¡Gracias!', when: 'Primer buzón tras no contestar.' },
  { id: 's8', channel: 'Voicemail · 2', tone: 'purple', ch: 'Buzón · audio', meta: '0:22', title: 'Buzón · segundo intento', content: 'Hola de nuevo {nombre}, soy {tú}. Solo cierro el tema: si {beneficio} no es prioridad ahora, no le insisto más. Un mensaje suyo y lo pauso. ¡Saludos!', when: 'Segundo buzón, con salida elegante.' },
]
const scriptGroups = computed(() => {
  const m = new Map<string, { label: string; tone: string; items: Script[] }>()
  for (const s of scripts) {
    if (!m.has(s.channel)) m.set(s.channel, { label: s.channel, tone: s.tone, items: [] })
    m.get(s.channel)!.items.push(s)
  }
  return [...m.values()]
})
const scriptSel = ref('s1')
const activeScript = computed(() => scripts.find((s) => s.id === scriptSel.value)!)
// call and voicemail share exactly the same audio detail (#31)
const isAudio = computed(() => /^(Llamada|Voicemail)/.test(activeScript.value.channel))
const isVoicemail = computed(() => activeScript.value.channel.startsWith('Voicemail'))

// audio-type detail (taken from #31)
const audioWave = [14, 28, 20, 34, 16, 26, 32, 14, 22, 30, 16, 26, 20, 12, 24]
const audioTxCall = [
  { t: 'Hola, buenas tardes, ¿hablo con [nombre]?', k: 'filler' },
  { t: 'Le hablo de Cadencia; ayudamos a equipos de soporte como el de [empresa] a bajar 30% el tiempo por ticket.', k: 'key' },
  { t: 'Sé que le llamo sin avisar,', k: 'filler' },
  { t: '¿le robo 30 segundos para ver si tiene sentido seguir?', k: 'key' },
]
const audioTxVoicemail = [
  { t: 'Hola [nombre], soy [tú] de Cadencia.', k: 'filler' },
  { t: 'Le llamo porque ayudamos a equipos como el de [empresa] a bajar 30% el tiempo por ticket.', k: 'key' },
  { t: 'Le dejo también un correo;', k: 'filler' },
  { t: 'si le interesa, respóndame por ahí y lo vemos con calma.', k: 'key' },
]
const audioTx = computed(() => (isVoicemail.value ? audioTxVoicemail : audioTxCall))
const analysisCall = [
  { k: 'Calidad de voz', v: 'Alta', tone: 'green' },
  { k: 'Ritmo', v: '148', unit: ' ppm', tone: '' },
  { k: 'Claridad / acento', v: '92%', tone: 'green' },
  { k: 'Muletillas', v: '3', tone: 'amber' },
]
const analysisVoicemail = [
  { k: 'Calidad de voz', v: 'Alta', tone: 'green' },
  { k: 'Duración', v: '0:18', tone: 'green' },
  { k: 'Claridad / acento', v: '95%', tone: 'green' },
  { k: 'Muletillas', v: '1', tone: '' },
]
const analysis = computed(() => (isVoicemail.value ? analysisVoicemail : analysisCall))
// checklist (outline) — from the preparer, where "Pace across the audio" would go
const audioChecklistCall = reactive([
  { t: 'Se presenta con nombre', done: true },
  { t: 'Explica el valor en una frase', done: true },
  { t: 'Pide permiso de tiempo', done: true },
  { t: 'Evita muletillas (3 detectadas)', done: false },
])
const audioChecklistVoicemail = reactive([
  { t: 'Se presenta con nombre', done: true },
  { t: 'Explica el valor en una frase', done: true },
  { t: 'Menciona el correo de apoyo', done: true },
  { t: 'Mensaje bajo 25 segundos', done: true },
])
const audioChecklist = computed(() => (isVoicemail.value ? audioChecklistVoicemail : audioChecklistCall))

// is the active script an email? (big subject, bold, larger text)
const isEmail = computed(() => activeScript.value.channel.startsWith('Email'))

// annotated content (same style as the transcript): key=green, filler=amber, var=variable
type Run = { t: string; k?: 'key' | 'filler' | 'var' }
type Blk = { style?: 'subject'; runs: Run[] }
const txContent: Record<string, Blk[]> = {
  s1: [
    { runs: [
      { t: 'Hola ' }, { t: '{nombre}', k: 'var' }, { t: ', vi que ' }, { t: '{gatillo}', k: 'var' }, { t: '. ' },
    ] },
    { runs: [
      { t: 'Ayudamos a equipos como el tuyo a ', k: 'key' }, { t: '{beneficio}', k: 'var' }, { t: '.', k: 'key' },
    ] },
    { runs: [{ t: '¿Tienes 10 min esta semana para verlo?', k: 'key' }] },
  ],
  s2: [
    { runs: [
      { t: 'Hola ' }, { t: '{nombre}', k: 'var' }, { t: ', te espero ' }, { t: '{día}', k: 'var' },
      { t: ' a las ' }, { t: '{hora}', k: 'var' }, { t: ' para ' }, { t: '{tema}', k: 'var' }, { t: '. ' },
    ] },
    { runs: [{ t: '¿Sigue en pie?', k: 'key' }] },
  ],
  s3: [
    { style: 'subject', runs: [{ t: 'Lo que vimos + siguiente paso' }] },
    { runs: [
      { t: 'Hola ' }, { t: '{nombre}', k: 'var' }, { t: ', gracias por tu tiempo hoy. ' },
      { t: 'Te dejo el cálculo del ahorro que revisamos.', k: 'key' },
    ] },
    { runs: [
      { t: '¿Avanzamos con ', k: 'key' }, { t: '{siguiente paso}', k: 'var' }, { t: '?', k: 'key' },
    ] },
  ],
  s4: [
    { style: 'subject', runs: [{ t: '¿Sigue siendo prioridad?' }] },
    { runs: [
      { t: 'Hola ' }, { t: '{nombre}', k: 'var' }, { t: ', hace un par de semanas hablamos de ' },
      { t: '{tema}', k: 'var' }, { t: '. ' },
    ] },
    { runs: [{ t: '¿Lo retomamos o lo pauso por ahora?', k: 'key' }] },
  ],
}
const txBlocks = computed<Blk[]>(() => txContent[activeScript.value.id] ?? [])

/* ===== #28 · objection library ===== */
type Obj = {
  id: string; group: string; gtone: string; title: string; tag: string; ttone: string
  sub?: string; status: string; technique: string; replies: string[]; avoid: string
  mastery: number; times: number
}
const objections: Obj[] = [
  { id: 'caro', group: 'Desbloqueadas con training · 14', gtone: 'green', title: '"Está muy caro"', tag: 'Precio', ttone: 'green', status: '✓ Desbloqueada · Unidad 3', technique: 'Reencuadre de precio a valor', replies: ['"Entiendo. ¿Comparado con qué? Muchos ven el precio hasta que calculamos el ahorro en tickets."', '"¿Le muestro cómo se paga solo en 3 meses con lo que ahorra?"'], avoid: 'Justificar el precio de inmediato o soltar un descuento sin entender el valor que buscan.', mastery: 78, times: 6 },
  { id: 'pensar', group: 'Desbloqueadas con training · 14', gtone: 'green', title: '"Lo tengo que pensar"', tag: 'Tiempo', ttone: 'muted', status: '✓ Desbloqueada · Unidad 2', technique: 'Aislar la objeción real', replies: ['"Claro. ¿Qué es lo que más te haría dudar — el precio, el momento o el encaje?"', '"Si eso se resolviera hoy, ¿avanzarías?"'], avoid: 'Presionar con urgencia falsa o dejarlo sin un próximo paso concreto.', mastery: 52, times: 3 },
  { id: 'proveedor', group: 'Desbloqueadas con training · 14', gtone: 'green', title: '"Ya tenemos proveedor"', tag: 'Status quo', ttone: 'muted', status: '✓ Desbloqueada · Unidad 4', technique: 'Diferenciación / migración', replies: ['"Perfecto, así ya conoces el terreno. ¿Qué te gustaría que hiciera mejor tu proveedor actual?"'], avoid: 'Atacar al proveedor actual o pedir que cambien sin mostrar una ganancia clara.', mastery: 40, times: 2 },
  { id: 'pequenos', group: 'Personalizadas · 5', gtone: 'purple', title: '"Somos muy pequeños para esto"', tag: 'Tú', ttone: 'purple', status: 'Personalizada por ti', technique: 'Prueba a escala', replies: ['"Justo por eso — empezamos con lo esencial y creces cuando tenga sentido, sin pagar de más hoy."'], avoid: 'Vender el plan completo de golpe.', mastery: 30, times: 1 },
  { id: 'malaexp', group: 'Personalizadas · 5', gtone: 'purple', title: '"El año pasado fue mala experiencia"', tag: 'Coach', ttone: 'purple', status: 'Añadida por tu coach', technique: 'Reconocer y diferenciar', replies: ['"Lamento que pasara. ¿Qué falló exactamente? Quiero asegurarme de que aquí no se repita."'], avoid: 'Minimizar lo que vivieron o prometer sin concretar cómo será distinto.', mastery: 20, times: 1 },
  { id: 'nofio', group: 'Por transcript · 3', gtone: 'amber', title: '"No me fío de algo tan nuevo"', tag: 'Pendiente', ttone: 'amber', sub: 'Nordic Ltd · 2 jul', status: '⧗ Pendiente de aprobación', technique: 'Reducir el riesgo percibido', replies: ['"Es válido. Por eso ofrecemos una prueba y casos de empresas como la tuya que ya lo usan."'], avoid: 'Ignorar la preocupación o exagerar la novedad.', mastery: 0, times: 0 },
  { id: 'nofunciona', group: 'Por transcript · 3', gtone: 'amber', title: '"¿Y si no funciona?"', tag: 'Pendiente', ttone: 'amber', sub: 'Acme Corp · 1 jul', status: '⧗ Pendiente de aprobación', technique: 'Garantía y próximos pasos', replies: ['"Buena pregunta. Definimos juntos qué es \'funcionar\' y medimos a los 30 días; si no, ajustamos."'], avoid: 'Prometer resultados absolutos sin métricas.', mastery: 0, times: 0 },
]
const groups = computed(() => {
  const m = new Map<string, { label: string; tone: string; items: Obj[] }>()
  for (const o of objections) {
    if (!m.has(o.group)) m.set(o.group, { label: o.group, tone: o.gtone, items: [] })
    m.get(o.group)!.items.push(o)
  }
  return [...m.values()]
})
const sel = ref('caro')
const activeObj = computed(() => objections.find((o) => o.id === sel.value)!)

/* ===== #26 · call preparer ===== */
const checklist = reactive([
  { t: 'Investiga la cuenta', done: true },
  { t: 'Define el objetivo', done: true },
  { t: 'Prepara tu apertura', done: true },
  { t: 'Anticipa objeciones', done: false, active: true },
  { t: 'Ten listo el caso de ROI', done: false },
  { t: 'Define próximos pasos', done: false },
])
const doneCount = computed(() => checklist.filter((c) => c.done).length)
const redirs = [
  { say: '"No tengo mucho tiempo."', tone: 'bad', r: '"Perfecto, lo hago en 10. Si algo le sirve seguimos; si no, le devuelvo su tiempo."' },
  { say: '"Ya tenemos un proveedor."', tone: 'warn', r: '"Genial, así ya conoce el tema. ¿Qué le cambiaría a lo que usan hoy?"' },
  { say: '"Mándeme la info por correo."', tone: 'warn', r: '"Claro. Para que sea útil, ¿cuál es su prioridad #1 ahora mismo?"' },
  { say: '"Está fuera de presupuesto."', tone: 'bad', r: '"Entiendo. ¿Le muestro el retorno antes de hablar de precio?"' },
]
</script>

<template>
  <AppTopBar :eyebrow="topEyebrow" :title="topTitle">
    <template #actions>
      <button v-if="active === 'Biblioteca de objeciones'" class="btn btn-primary"><AppIcon name="add" :size="16" />Nueva objeción</button>
      <template v-else-if="active === 'Preparador de llamada'">
        <div class="prog"><div class="prog__fill" :style="{ width: (doneCount / checklist.length) * 100 + '%' }" /></div>
        <span class="prog__count">{{ doneCount }}/{{ checklist.length }}</span>
      </template>
      <button v-else class="btn btn-primary"><AppIcon name="add" :size="16" />Nueva plantilla</button>
    </template>
  </AppTopBar>

  <div class="prac">
    <AppSubnav v-model="active" :items="subtabs" />

  <!-- ===== LIBRARY (#28) ===== -->
  <div v-if="active === 'Biblioteca de objeciones'" class="lib">
    <div class="list">
      <div class="list__search"><div class="search"><AppIcon name="search" :size="16" />Buscar objeción…</div></div>
      <div class="list__scroll">
        <template v-for="g in groups" :key="g.label">
          <div class="glabel" :class="`glabel--${g.tone}`">{{ g.label }}</div>
          <button
            v-for="o in g.items"
            :key="o.id"
            class="item"
            :class="{ 'item--on': sel === o.id }"
            @click="sel = o.id"
          >
            <div class="item__row">
              <span class="item__title">{{ o.title }}</span>
              <span class="tagpill" :class="`tagpill--${o.ttone}`">{{ o.tag }}</span>
            </div>
            <div v-if="o.id === 'caro'" class="item__sub item__sub--green">Reencuadre de valor</div>
            <div v-else-if="o.sub" class="item__sub">{{ o.sub }}</div>
          </button>
        </template>
      </div>
    </div>

    <div class="detail">
      <div class="detail__chips">
        <span class="tagpill" :class="`tagpill--${activeObj.ttone}`">{{ activeObj.tag }}</span>
        <span class="detail__estado">{{ activeObj.status }}</span>
      </div>
      <h2 class="detail__title">{{ activeObj.title }}</h2>
      <div class="detail__cols">
        <div class="detail__main">
          <div class="mono-h mono-h--green">Técnica recomendada</div>
          <div class="tecnica">{{ activeObj.technique }}</div>
          <div class="mono-h">Qué responder</div>
          <div v-for="(r, i) in activeObj.replies" :key="i" class="script">{{ r }}</div>
        </div>
        <div class="detail__side">
          <div class="mono-h mono-h--red">Qué evitar</div>
          <div class="evitar">{{ activeObj.avoid }}</div>
          <div class="card domcard">
            <div class="domcard__t">Tu dominio</div>
            <div class="dombar"><div class="dombar__fill" :style="{ width: activeObj.mastery + '%' }" /></div>
            <div class="domcard__meta">{{ activeObj.mastery }}% · practicada {{ activeObj.times }} {{ activeObj.times === 1 ? 'vez' : 'veces' }}</div>
          </div>
        </div>
      </div>
      <div class="detail__foot">
        <button class="btn btn-ghost">Añadir a un guion</button>
        <NuxtLink to="/exercises/1" class="btn btn-primary">Practicar esta objeción</NuxtLink>
      </div>
    </div>
  </div>

  <!-- ===== PREPARER (#26) ===== -->
  <div v-else-if="active === 'Preparador de llamada'" class="prep">
    <div class="check">
      <div class="mono-h">Checklist</div>
      <button
        v-for="c in checklist"
        :key="c.t"
        class="chk"
        :class="{ 'chk--active': c.active && !c.done }"
        @click="c.done = !c.done"
      >
        <span class="chk__box" :class="{ 'chk__box--on': c.done }">{{ c.done ? '✓' : '' }}</span>
        <div class="chk__meta">
          <div class="chk__t" :class="{ 'chk__t--done': c.done }">{{ c.t }}</div>
          <div v-if="c.active && !c.done" class="chk__hint">Mostrando guía →</div>
        </div>
      </button>
      <div class="railnote">
        Marca cada paso para armar tu <b>guion listo</b>. La guía de la derecha cambia con el paso active.
      </div>
    </div>

    <div class="guide">
      <div class="mono-h">Paso 4 · guía</div>
      <h3 class="guide__title">Anticipa objeciones</h3>
      <div class="mono-h mono-h--green">Diálogo de apertura sugerido</div>
      <div class="guide__script">
        "Gracias por el tiempo, Roberto. Preparé 15 minutos para entender su operación y
        mostrarle solo lo que aplique a Nordic. ¿Le parece?"
      </div>
      <div class="mono-h" style="margin-top: 24px">Si el cliente dice… → cómo redirigir</div>
      <div class="redirs">
        <div v-for="d in redirs" :key="d.say" class="redir" :class="`redir--${d.tone}`">
          <div class="redir__say" :class="`redir__say--${d.tone}`">{{ d.say }}</div>
          <div class="redir__r">→ {{ d.r }}</div>
        </div>
      </div>
      <div class="guide__foot">
        <button class="btn btn-ghost">Siguiente paso</button>
        <button class="btn btn-primary">✓ Marcar como listo</button>
      </div>
    </div>
  </div>

  <!-- ===== SCRIPT BANK (#30) · list + detail ===== -->
  <div v-else class="lib">
    <div class="list">
      <div class="list__search"><div class="search"><AppIcon name="search" :size="16" />Buscar plantilla…</div></div>
      <div class="list__scroll">
        <template v-for="g in scriptGroups" :key="g.label">
          <div class="glabel" :class="`glabel--${['green', 'amber', 'purple'].includes(g.tone) ? g.tone : 'muted'}`">{{ g.label }}</div>
          <button
            v-for="s in g.items"
            :key="s.id"
            class="item"
            :class="{ 'item--on': scriptSel === s.id }"
            @click="scriptSel = s.id"
          >
            <div class="item__row">
              <span class="item__title">{{ s.title }}</span>
              <span class="tagpill" :class="`tagpill--${s.tone}`">{{ s.ch }}</span>
            </div>
            <div class="item__sub">{{ s.meta || 'plantilla' }}</div>
          </button>
        </template>
      </div>
    </div>

    <div class="detail">
      <div class="detail__chips">
        <span class="tagpill" :class="`tagpill--${activeScript.tone}`">{{ activeScript.ch }}</span>
        <span class="detail__estado">{{ activeScript.meta || 'plantilla' }}</span>
      </div>
      <h2 class="detail__title">{{ activeScript.title }}</h2>

      <!-- CALL / VOICEMAIL (audio + audioChecklist, #31) -->
      <div v-if="isAudio" class="detail__cols">
        <div class="detail__main">
          <!-- audio player + transcript (the middle part of #31) -->
          <div class="audio">
            <div class="audio__play"><AppIcon name="play_arrow" :size="24" /></div>
            <div class="audio__wave">
              <span v-for="(h, i) in audioWave" :key="i" class="audio__bar" :style="{ height: h + 'px' }" />
            </div>
            <span class="audio__time">0:00 / {{ activeScript.meta }}</span>
          </div>
          <div class="mono-h" style="margin-top: 24px">Transcript anotado</div>
          <div class="atx">
            <span v-for="(s, i) in audioTx" :key="i" class="atx__seg" :class="`atx__seg--${s.k}`">{{ s.t }} </span>
          </div>
        </div>
        <div class="detail__side">
          <div class="mono-h">Análisis del audio</div>
          <div class="stats2">
            <div v-for="a in analysis" :key="a.k" class="stat2">
              <div class="stat2__k">{{ a.k }}</div>
              <div class="stat2__v" :class="`stat2__v--${a.tone || 'plain'}`">
                {{ a.v }}<span v-if="a.unit" class="stat2__unit">{{ a.unit }}</span>
              </div>
            </div>
          </div>
          <div class="mono-h" style="margin-top: 16px">Delineador</div>
          <div class="card delin">
            <button
              v-for="c in audioChecklist"
              :key="c.t"
              class="dchk"
              @click="c.done = !c.done"
            >
              <span class="dchk__box" :class="{ 'dchk__box--on': c.done }">{{ c.done ? '✓' : '' }}</span>
              <span class="dchk__t" :class="{ 'dchk__t--done': c.done }">{{ c.t }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- TEXT / EMAIL (same annotated style as the transcript) -->
      <div v-else class="detail__cols">
        <div class="detail__main">
          <div class="mono-h mono-h--green">{{ isEmail ? 'Vista previa del correo' : 'Contenido de la plantilla' }}</div>
          <div class="atx" :class="isEmail ? 'atx--email' : 'atx--sms'">
            <div v-for="(b, i) in txBlocks" :key="i" class="atx__blk" :class="b.style ? `atx__blk--${b.style}` : ''">
              <template v-for="(r, j) in b.runs" :key="j"><span :class="r.k ? `atx__seg--${r.k}` : ''">{{ r.t }}</span></template>
            </div>
          </div>
        </div>
        <div class="detail__side">
          <div class="mono-h">Cuándo usarla</div>
          <div class="usenote">{{ activeScript.when }}</div>
        </div>
      </div>

      <div class="detail__foot">
        <button class="btn btn-ghost">Copiar</button>
        <button class="btn btn-primary">Usar plantilla</button>
      </div>
    </div>
  </div>
  </div>
</template>

<style scoped>
/* layout con subnav lateral (AppSubnav) */
.prac {
  flex: 1;
  overflow: hidden;
  display: flex;
}

/* progress in the top bar (preparer) */
.prog {
  width: 140px;
  height: 6px;
  background: var(--border);
}
.prog__fill {
  height: 100%;
  background: var(--green);
}
.prog__count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--green);
}

/* ===== library ===== */
.lib {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.list {
  width: 420px;
  flex: 0 0 auto;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.list__search {
  padding: 18px 22px 12px;
}
.search {
  border: 1px solid var(--border);
  background: #fff;
  padding: 10px 13px;
  font-size: 13px;
  color: var(--text-faint);
  display: flex;
  align-items: center;
  gap: 8px;
}
.list__scroll {
  flex: 1;
  overflow: auto;
  padding: 0 22px 12px;
}
.glabel {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 12px 0 8px;
}
.glabel--green {
  color: var(--green);
}
.glabel--purple {
  color: #6b4f9e;
}
.glabel--amber {
  color: #8a6a15;
}
.item {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px solid var(--border-hair);
  border-left: 3px solid transparent;
  padding: 11px 14px;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.item:hover {
  background: var(--paper-2);
}
.item--on {
  background: var(--green-wash);
  border-left-color: var(--green);
  border-bottom-color: transparent;
}
.item__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.item__title {
  font-size: 14px;
  font-weight: 600;
}
.item__sub {
  font-size: 11.5px;
  color: var(--text-faint);
  margin-top: 2px;
}
.item__sub--green {
  color: #3a6b57;
}
.tagpill {
  font-family: var(--font-mono);
  font-size: 9px;
  padding: 2px 7px;
  flex: 0 0 auto;
}
.tagpill--green {
  background: var(--green-wash);
  color: var(--green);
}
.tagpill--purple {
  background: #efe7f7;
  color: #6b4f9e;
}
.tagpill--amber {
  background: var(--warn-wash);
  color: #8a6a15;
}
.tagpill--muted {
  color: var(--text-faint);
}
.detail {
  flex: 1;
  padding: 28px 32px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.detail__chips {
  display: flex;
  align-items: center;
  gap: 8px;
}
.detail__estado {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-faint);
}
.detail__title {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  margin: 10px 0 24px;
}
.detail__cols {
  display: flex;
  gap: 24px;
}
.detail__main {
  flex: 1;
  min-width: 0;
}
.detail__side {
  width: 300px;
  flex: 0 0 auto;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 10px;
}
.mono-h--green {
  color: var(--green);
}
.mono-h--red {
  color: var(--danger);
}
.technique {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
}
.script {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px 18px;
  font-size: 15px;
  line-height: 1.55;
  font-family: var(--font-serif);
  margin-bottom: 12px;
}
.avoid {
  background: var(--danger-wash);
  border-left: 3px solid var(--danger);
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.5;
  color: #3a433e;
  margin-bottom: 18px;
}
.domcard {
  padding: 16px;
}
.domcard__t {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}
.dombar {
  height: 6px;
  background: var(--border);
}
.dombar__fill {
  height: 100%;
  background: var(--green);
}
.domcard__meta {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 6px;
}
.detail__foot {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  padding-top: 20px;
}
.detail__foot .btn {
  padding: 13px 26px;
  font-size: 14px;
}

/* ===== preparer ===== */
.prep {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.check {
  width: 400px;
  flex: 0 0 auto;
  border-right: 1px solid var(--border);
  padding: 24px;
  overflow: auto;
}
.chk {
  display: flex;
  gap: 13px;
  align-items: center;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px solid var(--border-hair);
  padding: 13px 0;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.chk--active {
  background: var(--green-wash);
  border-left: 3px solid var(--green);
  border-bottom-color: transparent;
  margin: 5px -6px;
  padding: 15px 14px;
}
.chk__box {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex: 0 0 auto;
}
.chk__box--on {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.chk--active .chk__box {
  border-color: var(--green);
}
.chk__meta {
  flex: 1;
}
.chk__t {
  font-size: 14px;
  font-weight: 500;
}
.chk--active .chk__t {
  font-weight: 600;
}
.chk__t--done {
  color: #8a938d;
  text-decoration: line-through;
}
.chk__hint {
  font-size: 11px;
  color: var(--green);
}
.railnote {
  margin-top: 18px;
  background: #f0f5f2;
  padding: 14px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #2e5647;
}
.guide {
  flex: 1;
  padding: 28px 32px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.guide__title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  margin: 6px 0 20px;
}
.guide__script {
  background: #fff;
  border: 1px solid var(--border);
  padding: 18px 20px;
  font-size: 16px;
  line-height: 1.6;
  font-family: var(--font-serif);
}
.redirs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.redir {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px;
}
.redir--bad {
  border-left: 3px solid var(--danger);
}
.redir--warn {
  border-left: 3px solid #c79a2e;
}
.redir__say {
  font-size: 14px;
  font-weight: 600;
}
.redir__say--bad {
  color: var(--danger-deep);
}
.redir__say--warn {
  color: #8a6a15;
}
.redir__r {
  font-size: 13px;
  color: #3a433e;
  line-height: 1.5;
  margin-top: 8px;
}
.guide__foot {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  padding-top: 20px;
}
.guide__foot .btn {
  padding: 13px 24px;
  font-size: 14px;
}

/* ===== script bank (#30/#31) · detail ===== */
.glabel--muted {
  color: var(--text-faint);
}
.script--pre {
  white-space: pre-line;
}
.usenote {
  background: #f0f5f2;
  border-left: 3px solid var(--green);
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.5;
  color: #2e5647;
}

/* audio player (#31) */
.audio {
  background: var(--ink);
  color: #fff;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 18px;
}
.audio__play {
  width: 48px;
  height: 48px;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex: 0 0 auto;
}
.audio__wave {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 3px;
  height: 40px;
  overflow: hidden;
}
.audio__bar {
  width: 4px;
  background: var(--green-sage);
}
.audio__bar:nth-child(3n) {
  background: #4e9c7d;
}
.audio__time {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #99bbb0;
  flex: 0 0 auto;
}

/* annotated transcript (#31) */
.atx {
  background: #fff;
  border: 1px solid var(--border);
  padding: 20px 22px;
  font-size: 16px;
  line-height: 1.9;
  color: #26302b;
}
.atx__seg--key {
  background: #cde7da;
  padding: 1px 4px;
}
.atx__seg--filler {
  background: #efe2c5;
  padding: 1px 4px;
}
.atx__seg--var {
  border-bottom: 2px dashed #6b4f9e;
  color: #6b4f9e;
  font-weight: 600;
}

/* paragraphs (text / email use blocks; audio uses inline spans) */
.atx__blk {
  margin-bottom: 12px;
}
.atx__blk:last-child {
  margin-bottom: 0;
}

/* SMS · same annotated style as the transcript */
.atx--sms {
  font-family: var(--font-serif);
  font-size: 16px;
}

/* Email · email preview (same font size for now) */
.atx--email {
  font-family: var(--font-serif);
  font-size: 16px;
  line-height: 1.85;
  padding: 26px 28px;
}
.atx--email .atx__blk {
  margin-bottom: 16px;
}
.atx__blk--subject {
  font-weight: 700;
  line-height: 1.35;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--border);
}
.atx__blk--subject::before {
  content: 'Asunto';
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  font-weight: 400;
  margin-bottom: 6px;
}

/* audio analysis (#31) */
.stats2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.stat2 {
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px;
}
.stat2__k {
  font-size: 10px;
  color: var(--text-faint);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.stat2__v {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}
.stat2__v--green {
  color: var(--green);
}
.stat2__v--amber {
  color: #c79a2e;
}
.stat2__unit {
  font-size: 11px;
  color: var(--text-faint);
  font-family: var(--font-sans);
}

/* audioChecklist (from the preparer checklist) */
.delin {
  padding: 4px 16px;
}
.dchk {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px solid var(--border-hair);
  padding: 12px 0;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.delin .dchk:last-child {
  border-bottom: none;
}
.dchk__box {
  width: 22px;
  height: 22px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex: 0 0 auto;
}
.dchk__box--on {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.dchk__t {
  font-size: 13px;
  font-weight: 500;
}
.dchk__t--done {
  color: #8a938d;
  text-decoration: line-through;
}

/* responsive */
@media (max-width: 899px) {
  .prac {
    flex-direction: column;
    overflow: auto;
  }
  .lib,
  .prep {
    flex-direction: column;
    overflow: auto;
  }
  .gallery {
    grid-template-columns: 1fr;
  }
  .list,
  .check {
    width: auto;
    border-right: none;
    border-bottom: 1px solid var(--border);
    max-height: 280px;
  }
  .detail__cols {
    flex-direction: column;
  }
  .detail__side {
    width: 100%;
  }
  .redirs {
    grid-template-columns: 1fr;
  }
}
</style>
