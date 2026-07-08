<script setup lang="ts">
// 01 · Route — two views with a lateral subtab panel (like Organización #63):
//   · "Ruta": unit lessons (#01) + rail (goal/streak/league)
//   · "Cofres y certificados": rewards (#10) + rail (templates)
const subtabs = ['Ruta', 'Repaso de errores', 'Cofres y certificados', 'Tus llamadas reales', 'Certificaciones']
const active = ref('Ruta')

const eyebrows: Record<string, string> = {
  'Repaso de errores': 'Práctica',
  'Cofres y certificados': 'Recompensas',
  'Tus llamadas reales': 'Llamadas reales',
  Certificaciones: 'Nueva certificación',
}

// #13 · Your real calls
const calls = [
  { client: 'Acme Corp · demo', when: 'Hoy · 11:20', score: 91, dur: '14 min', result: 'Ganada', tone: 'ok' },
  { client: 'Beltran SA · seguimiento', when: 'Ayer · 16:05', score: 78, dur: '9 min', result: 'Seguimiento', tone: 'warn' },
  { client: 'Nordic Ltd · descubrimiento', when: '2 jul · 10:40', score: 64, dur: '22 min', result: 'Perdida', tone: 'bad' },
  { client: 'Delta Group · renovación', when: '1 jul · 09:15', score: 86, dur: '18 min', result: 'Ganada', tone: 'ok' },
]
const chipFor = (tone: string) =>
  tone === 'ok' ? 'chip-ok' : tone === 'warn' ? 'chip-warn' : 'chip-risk'
// #17 · recent calls (rail)
const recent = [
  { name: 'Nordic Ltd · descubrimiento', when: '2 jul · 22 min' },
  { name: 'Beltran SA · seguimiento', when: '1 jul · 9 min' },
]

// #18 · segmented transcript + #19 · generated exercises (when opening a call)
const callSel = ref<string | null>(null)
const openCall = (name: string) => (callSel.value = name)
const phases = [
  { n: '1 · Apertura', time: '00:00 – 02:10', tone: 'ok', chip: 'Bien' },
  { n: '2 · Descubrimiento', time: '02:10 – 08:40', tone: 'bad', chip: '3', active: true },
  { n: '3 · Pitch', time: '08:40 – 13:20', tone: 'ok', chip: 'Bien' },
  { n: '4 · Objeción de precio', time: '13:20 – 18:05', tone: 'warn', chip: '2' },
  { n: '5 · Cierre', time: '18:05 – 22:00', tone: 'bad', chip: '1' },
]
const tsc = [
  { who: 'Cliente', me: false, t: '02:14', text: '"Usamos una herramienta desde hace tres años, funciona bien."' },
  { who: 'Tú', me: true, t: '02:30', flag: 'bad', text: '"Ah ok. Bueno, nosotros somos más completos y también hacemos reportes, integraciones, automatización…"', improvement: 'lanzaste el pitch sin entender su necesidad. Pregunta antes de presentar.' },
  { who: 'Cliente', me: false, t: '03:05', text: '"Mmm, sí, tenemos casi todo eso ya."' },
  { who: 'Tú', me: true, t: '03:20', flag: 'warn', text: '"¿Y cuánto pagan al mes, si no es indiscreción?"', improvement: 'preguntaste precio muy pronto y sonó indiscreto. Muévelo después de crear valor.' },
]
const generated = [
  { icon: 'edit', chip: 'Fases 2 y 5 · Crítico', tone: 'bad', t: 'Corrige las frases clave', d: 'Reescribe las 3 frases que debilitaron tu llamada.' },
  { icon: 'call_end', chip: 'Fase 5 · Cierre', tone: 'bad', t: 'Termina la llamada', d: 'Tu cierre no dejó próximos pasos. Practica cerrar con una reunión agendada.' },
  { icon: 'swap_vert', chip: 'Fase 2 · Descubrimiento', tone: 'warn', t: 'Reordena el descubrimiento', d: 'Reacomoda tus preguntas para llegar al presupuesto sin repetir ni sonar indiscreto.' },
]
// #11 · Routes by role · choose. With no route chosen, the selection is shown.
const routes = [
  { name: 'SDR · Prospección', desc: 'Llamadas en frío, calificación y agendado de reuniones.', meta: 'Nivel 7 · 62% de la ruta · 18 lecciones', pct: 62, active: true },
  { name: 'Ejecutivo de cierre', desc: 'Negociación, manejo de objeciones y cierre consultivo.', meta: '14 lecciones · empezar →' },
  { name: 'Soporte & Customer Success', desc: 'Clientes molestos, retención, renovación y upsell.', meta: '12 lecciones · empezar →' },
  { name: 'Cobranza', desc: 'Recordatorios, promesas de pago y acuerdos.', meta: '🔒 Disponible en tu plan Pro', locked: true },
]
const routeSel = ref<string | null>(null)

const topEyebrow = computed(() => {
  if (active.value === 'Ruta') return routeSel.value ? 'Unidad 03' : 'Tu entrenamiento'
  return eyebrows[active.value] ?? ''
})
const topTitle = computed(() => {
  if (active.value === 'Ruta') return routeSel.value ? 'Manejo de objeciones' : 'Elige tu ruta por rol'
  return active.value
})

// #09 · Error review
const errors = [
  { name: 'Objeción de precio', meta: 'Unidad 03 · fallada 2 veces', n: 3 },
  { name: 'Cierre por urgencia', meta: 'Unidad 02 · fallada 1 vez', n: 2 },
  { name: '"Lo tengo que pensar"', meta: 'Unidad 03 · fallada 1 vez', n: 2 },
  { name: 'Preguntas de descubrimiento', meta: 'Unidad 01 · fallada 1 vez', n: 1 },
]

type St = 'done' | 'current' | 'locked'
const lessons: { n: string; name: string; st: St }[] = [
  { n: '01', name: 'Objeción de precio', st: 'done' },
  { n: '02', name: '"Lo tengo que pensar"', st: 'done' },
  { n: '03', name: 'Competidor más barato', st: 'current' },
  { n: '04', name: 'Presupuesto congelado', st: 'locked' },
  { n: '05', name: 'Cerrar la negociación', st: 'locked' },
]
const goalBars = [100, 70, 40]
const streak = [1, 1, 1, 1, 1, 0, 0]
const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

const certificates: { name: string; state: string; st: 'done' | 'progress' | 'locked' }[] = [
  { name: 'Fundamentos de llamada en frío', state: 'Obtenido · 18 jun', st: 'done' },
  { name: 'Manejo de objeciones', state: '60% completado', st: 'progress' },
  { name: 'Cierre consultivo', state: 'Bloqueado', st: 'locked' },
]
const templates = ['Guion de apertura en frío', 'Email de seguimiento', 'Matriz de objeciones']
</script>

<template>
  <AppTopBar :eyebrow="topEyebrow" :title="topTitle">
    <template #actions>
      <div class="stat"><span class="stat__ico stat__ico--streak"><AppIcon name="local_fire_department" :size="16" /></span>12</div>
      <div class="stat"><span class="stat__ico stat__ico--xp">XP</span>2,480</div>
      <div class="stat"><span class="stat__heart">♥</span>5</div>
    </template>
  </AppTopBar>

  <div class="ruta">
    <AppSubnav v-model="active" :items="subtabs" />

    <!-- ===== ROUTE VIEW ===== -->
    <div v-if="active === 'Ruta'" class="content">
      <!-- 11 · choose route by role (no route chosen) -->
      <div v-if="!routeSel" class="content__col">
        <p class="repaso-intro">
          Cada ruta adapta las lecciones, objeciones y simulaciones a tu día a día.
        </p>
        <div class="routes">
          <button
            v-for="r in routes"
            :key="r.name"
            class="route"
            :class="{ 'route--active': r.active, 'route--locked': r.locked }"
            :disabled="r.locked"
            @click="!r.locked && (routeSel = r.name)"
          >
            <div class="route__head">
              <span class="route__name">{{ r.name }}</span>
              <span v-if="r.active" class="route__badge">Activa</span>
            </div>
            <div class="route__desc">{{ r.desc }}</div>
            <div v-if="r.pct" class="route__bar"><div class="route__fill" :style="{ width: r.pct + '%' }" /></div>
            <div class="route__meta">{{ r.meta }}</div>
          </button>
        </div>
      </div>

      <!-- lessons of the chosen route (the previous view) -->
      <div v-else class="content__col">
        <button class="backlink" @click="routeSel = null">← Elegir otra ruta</button>
        <h3 class="h3">Continúa donde quedaste</h3>
        <div class="resume">
          <div class="resume__info">
            <div class="resume__kicker">Lección 03 · Roleplay</div>
            <div class="resume__title">Competidor más barato</div>
            <div class="resume__bar"><div class="resume__fill" style="width: 60%" /></div>
            <div class="resume__meta">3 de 5 lecciones · +40 XP al completar</div>
          </div>
          <NuxtLink to="/exercises/2" class="resume__cta">Continuar →</NuxtLink>
        </div>

        <div class="mono-h">Lecciones de la unidad</div>
        <div class="lessons">
          <component
            :is="l.st === 'current' ? 'NuxtLink' : 'div'"
            v-for="l in lessons"
            :key="l.n"
            :to="l.st === 'current' ? '/exercises/2' : undefined"
            class="lesson"
            :class="`lesson--${l.st}`"
          >
            <div class="lesson__n">{{ l.n }}</div>
            <div v-if="l.st === 'current'" class="lesson__body">
              <div class="lesson__name">{{ l.name }}</div>
              <div class="lesson__go">Continuar →</div>
            </div>
            <div v-else class="lesson__name lesson__name--flat" :class="{ 'lesson__name--done': l.st === 'done' }">
              {{ l.name }}
            </div>
            <span v-if="l.st === 'done'" class="lesson__check">✓</span>
            <span v-else-if="l.st === 'locked'" class="lesson__lock">🔒</span>
          </component>
        </div>
      </div>

      <aside v-if="routeSel" class="rail">
        <div class="card pad">
          <div class="rail__title">Meta diaria</div>
          <div class="metabars">
            <div v-for="(h, i) in goalBars" :key="i" class="metabar" :class="{ 'metabar--off': i === meta.length - 1 }" :style="{ height: h + '%' }" />
          </div>
          <div class="rail__note">2 de 3 lecciones · ¡una más!</div>
        </div>
        <div class="card pad">
          <div class="rail__head">
            <div class="rail__title">Racha</div>
            <div class="rail__streak">12</div>
          </div>
          <div class="rachabars">
            <div v-for="(d, i) in streak" :key="i" class="rachabar" :class="{ 'rachabar--off': !d }" />
          </div>
          <div class="rachadays"><span v-for="(d, i) in days" :key="i">{{ d }}</span></div>
        </div>
        <div class="liga">
          <div class="liga__kicker">Liga Oro</div>
          <div class="liga__pos">Puesto #4</div>
          <div class="liga__note">Te faltan 60 XP para subir al #3</div>
        </div>
      </aside>
    </div>

    <!-- ===== ERROR REVIEW VIEW (#09) ===== -->
    <div v-else-if="active === 'Repaso de errores'" class="content">
      <div class="content__col">
        <p class="repaso-intro">
          Reforzamos las respuestas que fallaste antes de que avances de unidad.
        </p>
        <div class="errs">
          <div v-for="e in errors" :key="e.name" class="err">
            <div class="err__ico">!</div>
            <div class="err__meta">
              <div class="err__name">{{ e.name }}</div>
              <div class="err__sub">{{ e.meta }}</div>
            </div>
            <span class="err__n">×{{ e.n }}</span>
          </div>
        </div>
      </div>

      <aside class="rail">
        <div class="objetivo">
          <div class="objetivo__k">Precisión objetivo</div>
          <div class="objetivo__nums">
            <span>89%</span><span class="objetivo__arrow">→</span><span class="objetivo__goal">94%</span>
          </div>
          <div class="objetivo__note">Domina estas 8 para alcanzar tu meta.</div>
        </div>
        <NuxtLink to="/exercises/1" class="repaso-cta">Empezar repaso (8)</NuxtLink>
        <div class="tipcard">
          Tip: el repaso mezcla los formatos (elegir, roleplay, detectar error) para que
          domines cada objeción de verdad.
        </div>
      </aside>
    </div>

    <!-- ===== CHESTS & CERTIFICATES VIEW ===== -->
    <div v-else-if="active === 'Cofres y certificados'" class="content">
      <div class="content__col">
        <div class="chest">
          <div class="chest__icon"><AppIcon name="redeem" :size="22" /></div>
          <div class="chest__info">
            <div class="chest__kicker">Cofre de unidad</div>
            <div class="chest__title">Unidad 03 completada</div>
            <div class="chest__meta">Contiene 1 plantilla de cierre + 60 XP</div>
          </div>
          <button class="chest__cta">Abrir cofre</button>
        </div>

        <div class="mono-h">Tus certificados</div>
        <div class="certs">
          <div v-for="c in certificates" :key="c.name" class="cert" :class="{ 'cert--dim': c.st !== 'done' }">
            <div class="cert__icon" :class="`cert__icon--${c.st}`"><AppIcon :name="c.st === 'locked' ? 'lock' : 'workspace_premium'" :size="18" /></div>
            <div class="cert__name">{{ c.name }}</div>
            <div class="cert__state" :class="{ 'cert__state--done': c.st === 'done' }">{{ c.state }}</div>
          </div>
        </div>
      </div>

      <aside class="rail">
        <div class="card pad">
          <div class="rail__title">Plantillas desbloqueadas</div>
          <div v-for="p in templates" :key="p" class="tpl">
            <span class="tpl__ico"><AppIcon name="check" :size="15" /></span><span>{{ p }}</span>
          </div>
        </div>
        <div class="railnote">
          Completa la Unidad 04 para desbloquear el certificado de <b>Manejo de objeciones</b>.
        </div>
      </aside>
    </div>

    <!-- ===== YOUR REAL CALLS VIEW (#13/#17) ===== -->
    <div v-else-if="active === 'Tus llamadas reales'" class="content">
      <!-- #18 segmented transcript + #19 generated exercises (call opened) -->
      <template v-if="callSel">
        <div class="fases">
          <button class="backlink" @click="callSel = null">← Práctica</button>
          <div class="fases__head">
            <div class="fases__title">5 fases</div>
            <div class="fases__mej"><b>6</b> mejoras</div>
          </div>
          <div v-for="f in phases" :key="f.n" class="fase" :class="{ 'fase--active': f.active }">
            <span class="fase__bar" :class="`fase__bar--${f.tone}`" />
            <div class="fase__meta">
              <div class="fase__n">{{ f.n }}</div>
              <div class="fase__time">{{ f.time }}</div>
            </div>
            <span class="chip" :class="chipFor(f.tone)">{{ f.chip }}</span>
          </div>
        </div>

        <div class="content__col">
          <div class="tsc-head">
            <span class="mono-h" style="margin: 0">Fase 2 · Descubrimiento</span>
            <span class="tsc-time">02:10 – 08:40</span>
          </div>
          <div class="tsc">
            <div v-for="(m, i) in tsc" :key="i" class="turn">
              <div class="turn__side">
                <div class="turn__who" :class="{ 'turn__who--me': m.me }">{{ m.who }}</div>
                <div class="turn__t">{{ m.t }}</div>
              </div>
              <div class="turn__bubble" :class="m.flag ? `turn__bubble--${m.flag}` : ''">
                {{ m.text }}
                <div v-if="m.improvement" class="turn__mejora" :class="`turn__mejora--${m.flag}`">
                  <b>Mejora:</b> {{ m.improvement }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="genex">
          <div class="mono-h" style="margin: 0 0 4px">Ejercicios generados</div>
          <NuxtLink v-for="g in generated" :key="g.t" to="/exercises/1" class="genex__card">
            <div class="genex__icon" :class="`genex__icon--${g.tone}`"><AppIcon :name="g.icon" :size="18" /></div>
            <div class="genex__body">
              <span class="chip" :class="chipFor(g.tone)">{{ g.chip }}</span>
              <div class="genex__t">{{ g.t }}</div>
              <div class="genex__d">{{ g.d }}</div>
            </div>
            <span class="genex__go">Empezar →</span>
          </NuxtLink>
        </aside>
      </template>

      <!-- list: upload transcript + listing + rail -->
      <template v-else>
      <div class="content__col">
        <!-- 17 · transcribe & correct · upload the transcript -->
        <p class="repaso-intro">
          Sube una llamada real y la convertimos en práctica personalizada: la dividimos
          en fases y generamos ejercicios sobre tus puntos débiles.
        </p>
        <div class="dropzone">
          <div class="dropzone__icon">↥</div>
          <div class="dropzone__title">Arrastra tu llamada aquí</div>
          <div class="dropzone__sub">Audio (.mp3, .m4a, .wav) o texto (.txt, .vtt, .srt) · máx. 90 min</div>
          <button class="dropzone__btn">Seleccionar archivo</button>
        </div>

        <div class="orsource"><span />O conecta una fuente<span /></div>

        <!-- existing calls listing -->
        <div class="calls">
          <div class="calls__row calls__row--head">
            <span>Cliente</span><span>Puntaje</span><span>Duración</span><span>Resultado</span>
          </div>
          <div v-for="c in calls" :key="c.client" class="calls__row calls__row--link" @click="openCall(c.client)">
            <div>
              <div class="calls__client">{{ c.client }}</div>
              <div class="calls__when">{{ c.when }}</div>
            </div>
            <div><span class="calls__score" :class="`calls__score--${c.tone}`">{{ c.score }}</span></div>
            <div class="calls__dur">{{ c.dur }}</div>
            <div><span class="chip" :class="chipFor(c.tone)">{{ c.result }}</span></div>
          </div>
        </div>
      </div>

      <aside class="rail">
        <div class="avg">
          <div class="avg__k">Promedio 12 llamadas</div>
          <div class="avg__n">82</div>
          <div class="avg__note">▲ 6 puntos vs. semana pasada</div>
        </div>
        <div class="card pad">
          <div class="pattern__k">Patrón detectado</div>
          <div class="pattern__t">
            Pierdes fuerza al hablar de precio. Te sugerimos repetir la unidad
            <b>Manejo de objeciones</b>.
          </div>
          <NuxtLink to="/exercises/1" class="pattern__cta">Practicar ahora</NuxtLink>
        </div>

        <!-- recent calls (#17) -->
        <div class="rail__title rail__title--sp">Llamadas recientes</div>
        <button v-for="r in recent" :key="r.name" class="recent" @click="openCall(r.name)">
          <div class="recent__ico"><AppIcon name="voicemail" :size="18" /></div>
          <div class="recent__meta">
            <div class="recent__name">{{ r.name }}</div>
            <div class="recent__when">{{ r.when }}</div>
          </div>
          <span class="recent__use">Usar →</span>
        </button>
        <div class="railnote">
          Tus transcripts se procesan de forma privada y puedes borrarlos cuando quieras.
        </div>
      </aside>
      </template>
    </div>

    <!-- ===== CERTIFICATIONS VIEW (wizard #60) ===== -->
    <CertWizard v-else />
  </div>
</template>

<style scoped>
/* stats del top bar */
.stat {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
}
.stat__ico {
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
.stat__ico--streak {
  background: #fdecd6;
  color: var(--warn-strong);
}
.stat__ico--xp {
  background: var(--green-wash);
  color: var(--green);
  font-size: 11px;
  font-weight: 700;
}
.stat__heart {
  color: var(--green);
}

/* layout with lateral subtab panel (AppSubnav) */
.ruta {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.content {
  flex: 1;
  overflow: auto;
  padding: 28px 32px;
  display: flex;
  gap: 24px;
}
.content__col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 26px 0 12px;
}
.h3 {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
}

/* current lesson */
.resume {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 26px 28px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.resume__info {
  flex: 1;
  min-width: 0;
}
.resume__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  opacity: 0.7;
}
.resume__title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  margin: 6px 0 12px;
}
.resume__bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  max-width: 280px;
}
.resume__fill {
  height: 100%;
  background: var(--green-sage);
}
.resume__meta {
  font-size: 12px;
  opacity: 0.8;
  margin-top: 7px;
}
.resume__cta {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 15px 26px;
  flex: 0 0 auto;
  text-decoration: none;
}

/* lessons */
.lessons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.lesson {
  display: flex;
  gap: 14px;
  align-items: center;
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 16px;
  text-decoration: none;
  color: inherit;
}
.lesson--current {
  background: var(--green);
  color: #fff;
  border-color: var(--green);
}
.lesson--locked {
  opacity: 0.55;
}
.lesson__n {
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--border-strong);
  width: 22px;
  flex: 0 0 auto;
}
.lesson--current .lesson__n {
  color: rgba(255, 255, 255, 0.55);
}
.lesson__body {
  flex: 1;
}
.lesson__name {
  font-size: 14px;
  font-weight: 600;
}
.lesson__name--flat {
  flex: 1;
  font-size: 13.5px;
  font-weight: 500;
}
.lesson__name--done {
  color: #8a938d;
  text-decoration: line-through;
}
.lesson__go {
  font-size: 11px;
  opacity: 0.8;
}
.lesson__check {
  color: var(--green);
}
.lesson__lock {
  color: #b8bfb9;
}

/* rail */
.rail {
  width: 300px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.pad {
  padding: 18px;
}
.rail__title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 14px;
}
.rail__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 14px;
}
.rail__streak {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--warn-strong);
}
.rail__note {
  font-size: 12px;
  color: var(--text-soft);
  margin-top: 10px;
}
.metabars {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 64px;
}
.metabar {
  flex: 1;
  background: var(--green);
  align-self: flex-end;
}
.metabar--off {
  background: #e0e5e1;
}
.rachabars {
  display: flex;
  gap: 6px;
}
.rachabar {
  flex: 1;
  height: 26px;
  background: var(--green);
}
.rachabar--off {
  background: #e0e5e1;
}
.rachadays {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  color: var(--text-faint);
  margin-top: 5px;
  font-family: var(--font-mono);
}
.rachadays span {
  flex: 1;
  text-align: center;
}
.liga {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 18px;
}
.liga__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  opacity: 0.7;
}
.liga__pos {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  margin: 4px 0;
}
.liga__note {
  font-size: 12px;
  opacity: 0.85;
}

/* chest + certificates */
.chest {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 24px 26px;
  display: flex;
  align-items: center;
  gap: 22px;
}
.chest__icon {
  width: 68px;
  height: 68px;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  flex: 0 0 auto;
}
.chest__info {
  flex: 1;
  min-width: 0;
}
.chest__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.7;
}
.chest__title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  margin: 4px 0;
}
.chest__meta {
  font-size: 13px;
  opacity: 0.85;
}
.chest__cta {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 14px 26px;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
  flex: 0 0 auto;
}
.certs {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
.cert {
  border: 1px solid var(--border);
  background: #fff;
  padding: 22px;
  text-align: center;
}
.cert--dim {
  opacity: 0.6;
}
.cert__icon {
  width: 52px;
  height: 52px;
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}
.cert__icon--done {
  background: var(--green);
  color: #fff;
}
.cert__icon--progress,
.cert__icon--locked {
  border: 1.5px solid var(--border-strong);
  color: #b8bfb9;
}
.cert__name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.25;
}
.cert__state {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 6px;
}
.cert__state--done {
  color: var(--green);
}
.tpl {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid var(--border-hair);
  font-size: 13px;
}
.tpl__ico {
  color: var(--green);
}
.railnote {
  background: #f0f5f2;
  padding: 16px 18px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #2e5647;
}

/* ===== #11 · choose route by role ===== */
.backlink {
  align-self: flex-start;
  background: none;
  border: none;
  color: var(--green);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font-sans);
  padding: 0;
  margin-bottom: 16px;
}
.routes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.route {
  border: 1px solid var(--border);
  background: #fff;
  padding: 24px;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.route:hover:not(:disabled) {
  border-color: var(--green);
  box-shadow: 0 6px 18px -12px rgba(20, 24, 26, 0.4);
}
.route--active {
  background: var(--green-wash);
  border: 1px solid var(--green-wash);
  border-left: 3px solid var(--green);
}
.route--locked {
  opacity: 0.6;
  cursor: default;
}
.route__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.route__name {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}
.route__badge {
  font-family: var(--font-mono);
  font-size: 10px;
  background: var(--green);
  color: #fff;
  padding: 3px 9px;
}
.route__desc {
  font-size: 13.5px;
  color: var(--text-soft);
  margin-top: 8px;
}
.route--active .route__desc {
  color: #3a6b57;
}
.route__bar {
  margin-top: 16px;
  height: 5px;
  background: #caded3;
}
.route__fill {
  height: 100%;
  background: var(--green);
}
.route__meta {
  font-size: 12px;
  color: var(--text-faint);
  margin-top: 12px;
}
.route--active .route__meta {
  color: #3a6b57;
}

/* ===== #17 · upload transcript + #13 · calls ===== */
.dropzone {
  border: 1.5px dashed var(--border-strong);
  background: #fff;
  padding: 48px 24px;
  text-align: center;
}
.dropzone__icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 16px;
  background: var(--green-wash);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}
.dropzone__title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}
.dropzone__sub {
  font-size: 13px;
  color: var(--text-faint);
  margin-top: 6px;
}
.dropzone__btn {
  margin-top: 18px;
  border: 1px solid var(--border-strong);
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  padding: 11px 22px;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.orsource {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;
  color: #b8bfb9;
  font-size: 11px;
  font-family: var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.orsource span {
  flex: 1;
  height: 1px;
  background: var(--border);
}
.rail__title--sp {
  margin-top: 4px;
}
.recent {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 16px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  width: 100%;
}
.recent:hover {
  border-color: var(--green);
}
.recent__ico {
  width: 36px;
  height: 36px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.recent__meta {
  flex: 1;
  min-width: 0;
}
.recent__name {
  font-size: 13px;
  font-weight: 600;
}
.recent__when {
  font-size: 11px;
  color: var(--text-faint);
}
.recent__use {
  font-size: 12px;
  color: var(--green);
  font-weight: 600;
}
.calls__row {
  display: grid;
  grid-template-columns: 1.6fr 90px 100px 1fr;
  gap: 12px;
  align-items: center;
  padding: 16px 4px;
  border-bottom: 1px solid var(--border-hair);
}
.calls__row--head {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
  padding: 0 4px 12px;
  border-bottom: 1px solid var(--border);
}
.calls__client {
  font-size: 14px;
  font-weight: 600;
}
.calls__when {
  font-size: 11px;
  color: var(--text-faint);
}
.calls__score {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 600;
  color: #fff;
}
.calls__score--ok {
  background: var(--green);
}
.calls__score--warn {
  background: #c79a2e;
}
.calls__score--bad {
  background: var(--danger);
}
.calls__dur {
  font-size: 13px;
  color: var(--text-soft);
}
.calls__row--link {
  cursor: pointer;
}
.calls__row--link:hover {
  background: var(--paper-2);
}

/* ===== #18 segmented transcript ===== */
.fases {
  width: 300px;
  flex: 0 0 auto;
}
.fases__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 16px;
}
.fases__title {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
}
.fases__mej {
  font-size: 11px;
  color: var(--text-faint);
}
.fases__mej b {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--danger);
}
.fase {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid var(--border-hair);
}
.fase--active {
  background: var(--green-wash);
  margin: 0 -8px;
  padding-left: 8px;
  padding-right: 8px;
}
.fase__bar {
  width: 4px;
  height: 40px;
  flex: 0 0 auto;
}
.fase__bar--ok {
  background: var(--green);
}
.fase__bar--warn {
  background: #c79a2e;
}
.fase__bar--bad {
  background: var(--danger);
}
.fase__meta {
  flex: 1;
}
.fase__n {
  font-size: 13.5px;
  font-weight: 600;
}
.fase__time {
  font-size: 11px;
  color: var(--text-faint);
}
.tsc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.tsc-time {
  font-size: 12px;
  color: var(--text-soft);
}
.tsc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.turn {
  display: flex;
  gap: 12px;
}
.turn__side {
  width: 70px;
  flex: 0 0 auto;
  text-align: right;
}
.turn__who {
  font-size: 12px;
  font-weight: 600;
}
.turn__who--me {
  color: var(--green);
}
.turn__t {
  font-family: var(--font-mono);
  font-size: 10px;
  color: #b8bfb9;
}
.turn__bubble {
  flex: 1;
  background: #fff;
  border: 1px solid var(--border);
  padding: 13px 15px;
  font-size: 14px;
  line-height: 1.55;
}
.turn__bubble--bad {
  background: var(--danger-wash);
  border: none;
  border-left: 3px solid var(--danger);
}
.turn__bubble--warn {
  background: var(--warn-wash);
  border: none;
  border-left: 3px solid #c79a2e;
}
.turn__mejora {
  margin-top: 8px;
  font-size: 12px;
}
.turn__mejora--bad {
  color: var(--danger-deep);
}
.turn__mejora--warn {
  color: var(--warn);
}

/* ===== #19 generated exercises (right) ===== */
.genex {
  width: 340px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.genex__card {
  border: 1px solid var(--border);
  background: #fff;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  color: inherit;
}
.genex__card:hover {
  border-color: var(--green);
}
.genex__icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
}
.genex__icon--bad {
  background: var(--danger-wash);
  color: var(--danger);
}
.genex__icon--warn {
  background: var(--warn-wash);
  color: var(--warn);
}
.genex__t {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  margin-top: 6px;
}
.genex__d {
  font-size: 12.5px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 2px;
}
.genex__go {
  color: var(--green);
  font-weight: 600;
  font-size: 13px;
}
.avg {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 22px;
  text-align: center;
}
.avg__k {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  opacity: 0.7;
}
.avg__n {
  font-family: var(--font-serif);
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
  margin: 6px 0;
}
.avg__note {
  font-size: 12px;
  opacity: 0.85;
}
.pattern__k {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--danger);
  margin-bottom: 8px;
}
.pattern__t {
  font-size: 13px;
  line-height: 1.55;
  color: #3a433e;
}
.pattern__cta {
  display: block;
  background: var(--green);
  color: #fff;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  padding: 11px;
  margin-top: 14px;
  text-decoration: none;
}

/* ===== #09 · error review ===== */
.repaso-intro {
  font-size: 14px;
  color: var(--text-soft);
  margin: 0 0 16px;
}
.errs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.err {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px 18px;
}
.err__ico {
  width: 38px;
  height: 38px;
  background: var(--danger-wash);
  color: var(--danger);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex: 0 0 auto;
}
.err__meta {
  flex: 1;
  min-width: 0;
}
.err__name {
  font-size: 14px;
  font-weight: 600;
}
.err__sub {
  font-size: 11px;
  color: var(--text-faint);
}
.err__n {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-soft);
}
.objetivo {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 22px;
}
.objetivo__k {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  opacity: 0.7;
}
.objetivo__nums {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 6px 0 12px;
}
.objetivo__nums span {
  font-family: var(--font-serif);
  font-size: 38px;
  font-weight: 600;
}
.objetivo__arrow {
  font-size: 20px !important;
  opacity: 0.7;
}
.objetivo__goal {
  color: var(--green-sage);
}
.objetivo__note {
  font-size: 12px;
  opacity: 0.85;
}
.repaso-cta {
  background: var(--green);
  color: #fff;
  text-align: center;
  font-weight: 600;
  font-size: 15px;
  padding: 16px;
  text-decoration: none;
}
.tipcard {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--text-soft);
}

/* ===== responsive ===== */
@media (max-width: 899px) {
  .ruta {
    flex-direction: column;
    overflow: auto;
  }
  .content {
    flex-direction: column;
    padding: 18px 16px;
    gap: 18px;
  }
  .resume,
  .chest {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 20px;
  }
  .lessons,
  .certs,
  .errs,
  .routes {
    grid-template-columns: 1fr;
  }
  .calls {
    overflow-x: auto;
  }
  .calls__row {
    min-width: 480px;
  }
  .rail,
  .fases,
  .genex {
    width: 100%;
  }
}
</style>
