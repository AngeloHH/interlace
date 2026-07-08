<script setup lang="ts">
// Onboarding 18 · Your personalized route (dashboard). Last screen → panel.
defineEmits<{ continue: [] }>()

type State = 'done' | 'current' | 'focus' | 'locked'
const units: { title: string; short: string; desc: string; state: State; tag?: string }[] = [
  { title: 'Unidad 1 · Apertura y guion', short: 'U1 · Apertura', desc: 'Dominada en el diagnóstico · saltada', state: 'done' },
  { title: 'Unidad 2 · Calificación', short: 'U2 · Calificación', desc: 'Dominada en el diagnóstico · saltada', state: 'done' },
  { title: 'Unidad 3 · Manejo de objeciones', short: 'U3 · Manejo de objeciones', desc: 'Empezar aquí · 5 lecciones', state: 'current' },
  { title: 'Unidad 4 · Cierre', short: 'U4 · Cierre', desc: 'Priorizada según tu meta', state: 'focus', tag: 'Tu foco' },
  { title: 'Unidad 5 · Negociación avanzada', short: 'U5 · Negociación avanzada', desc: 'Bloqueada', state: 'locked' },
]
const icon: Record<State, string> = { done: 'check', current: 'play_arrow', focus: 'star', locked: 'lock' }

const nav = ['Ruta', 'Práctica', 'Liga', 'Progreso', 'Canales', 'Llamadas']
const profile = [
  { k: 'Rol', v: 'SDR + Cierre' },
  { k: 'Industria', v: 'Ventas B2B' },
  { k: 'Enfoque', v: 'Cerrar' },
  { k: 'Meta diaria', v: 'Intenso' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <div class="screen">
      <div class="mhead">
        <div class="mhead__kicker">Tu ruta · SDR + Cierre</div>
        <div class="mhead__row">
          <div class="mhead__title">Ruta personalizada</div>
          <div class="mlevel"><span class="mlevel__n">4</span><span class="mlevel__lbl">Nivel</span></div>
        </div>
      </div>

      <div class="mbanner">
        <div class="mbanner__kicker">Armada con tu diagnóstico</div>
        <div class="mbanner__title">Empiezas en la Unidad 3</div>
        <div class="mbanner__desc">Saltamos lo que ya dominas. Tu foco: <b>cerrar</b>.</div>
      </div>

      <div class="mtl">
        <div class="mtl__line" />
        <div v-for="u in units" :key="u.short" class="mtl__item" :class="{ 'mtl__item--dim': u.state === 'locked' }">
          <div class="node" :class="`node--${u.state}`"><AppIcon :name="icon[u.state]" :size="16" /></div>
          <div class="ucard" :class="`ucard--${u.state}`">
            <div class="ucard__t">
              {{ u.short }}<span v-if="u.tag" class="ucard__tag">{{ u.tag }}</span>
            </div>
            <div class="ucard__d" :class="{ 'ucard__d--green': u.state === 'current' }">{{ u.desc }}</div>
          </div>
        </div>
      </div>

      <div class="foot">
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Empezar Unidad 3 →</button>
      </div>
    </div>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card dash">
      <!-- sidebar -->
      <aside class="side">
        <div class="brand">
          <span class="brand__mark" />
          <span class="brand__name">Cadencia</span>
        </div>
        <nav class="snav">
          <div
            v-for="(item, i) in nav"
            :key="item"
            class="snav__item"
            :class="{ 'snav__item--on': i === 0 }"
          >
            {{ item }}
          </div>
        </nav>
        <div class="suser">
          <div class="suser__avatar">A</div>
          <div>
            <div class="suser__name">Ana Torres</div>
            <div class="suser__role">Nivel 4 · SDR</div>
          </div>
        </div>
      </aside>

      <!-- main -->
      <div class="main">
        <header class="dhead">
          <div>
            <div class="dhead__kicker">Tu ruta · SDR + Cierre · Ventas B2B</div>
            <div class="dhead__title">Ruta personalizada</div>
          </div>
          <div class="dhead__stats">
            <div class="stat"><span class="stat__ico stat__ico--streak"><AppIcon name="local_fire_department" :size="15" /></span>1</div>
            <div class="stat"><span class="stat__ico stat__ico--xp">XP</span>0</div>
          </div>
        </header>

        <div class="dbody">
          <div class="dmain">
            <div class="dbanner">
              <div class="dbanner__badge">
                <div class="dbanner__num">4</div>
                <div class="dbanner__lbl">Nivel</div>
              </div>
              <div class="dbanner__mid">
                <div class="dbanner__kicker">Armada con tu diagnóstico</div>
                <div class="dbanner__title">Empiezas en la Unidad 3</div>
                <div class="dbanner__desc">Saltamos lo que ya dominas. Tu foco principal: <b>cerrar</b>.</div>
              </div>
              <button class="dbanner__cta" @click="$emit('continue')">Empezar Unidad 3 →</button>
            </div>

            <div class="dtl-h">Tu ruta</div>
            <div class="dtl">
              <div class="dtl__line" />
              <div v-for="u in units" :key="u.short" class="dtl__item" :class="{ 'dtl__item--dim': u.state === 'locked' }">
                <div class="node" :class="`node--${u.state}`"><AppIcon :name="icon[u.state]" :size="16" /></div>
                <div class="ucard" :class="`ucard--${u.state}`">
                  <div class="ucard__t">
                    {{ u.title }}<span v-if="u.tag" class="ucard__tag">{{ u.tag }}</span>
                  </div>
                  <div class="ucard__d" :class="{ 'ucard__d--green': u.state === 'current' }">{{ u.desc }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- right rail -->
          <aside class="rail">
            <div class="rcard">
              <div class="rcard__h">Tu perfil</div>
              <div v-for="p in profile" :key="p.k" class="rrow">
                <span class="rrow__k">{{ p.k }}</span><span class="rrow__v">{{ p.v }}</span>
              </div>
            </div>
            <div class="rnote">
              Tu ruta se reajusta sola: si fallas objeciones, volvemos a reforzarlas antes de avanzar.
            </div>
            <div class="rcard">
              <div class="rgoal-t">Primera meta</div>
              <div class="rgoal-d">
                Completa la Unidad 3 esta semana para desbloquear tu foco: <b>Cierre</b>.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ================= unit nodes / cards (shared) ================= */
.node {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex: 0 0 auto;
  z-index: 1;
}
.node--done,
.node--current {
  background: var(--green);
}
.node--focus {
  background: var(--ink);
  font-size: 12px;
}
.node--locked {
  background: #e4e9f2;
  color: #9aa3b2;
}
.ucard {
  flex: 1;
  background: #fff;
  border: 1px solid var(--border);
}
.ucard--current {
  border: 2px solid var(--green);
}
.ucard--focus {
  border: 1px solid var(--ink);
}
.ucard__tag {
  font-family: var(--font-mono);
  background: var(--ink);
  color: #fff;
  margin-left: 6px;
}
.ucard__d--green {
  color: var(--green) !important;
  font-weight: 600;
}

/* ================= MOBILE ================= */
.screen {
  min-height: 100vh;
  background: var(--paper);
  color: var(--text);
  display: flex;
  flex-direction: column;
}
.mhead {
  padding: 16px 24px 12px;
  border-bottom: 1px solid var(--border);
}
.mhead__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.mhead__row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 4px;
}
.mhead__title {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.1;
}
.mlevel {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--ink);
  color: #fff;
  padding: 6px 11px;
}
.mlevel__n {
  color: var(--green-mint);
  font-family: var(--font-serif);
  font-weight: 600;
}
.mlevel__lbl {
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mbanner {
  margin: 12px 18px 4px;
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 14px 16px;
}
.mbanner__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.7;
}
.mbanner__title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 600;
  margin: 3px 0;
}
.mbanner__desc {
  font-size: 11.5px;
  opacity: 0.85;
  line-height: 1.4;
}
.mbanner__desc b {
  color: var(--green-mint);
}
.mtl {
  flex: 1;
  padding: 12px 18px 8px;
  position: relative;
}
.mtl__line {
  position: absolute;
  left: 35px;
  top: 20px;
  bottom: 14px;
  width: 2px;
  background: #e0e5e1;
}
.mtl__item {
  display: flex;
  gap: 13px;
  align-items: center;
  margin-bottom: 10px;
  position: relative;
}
.mtl__item--dim {
  opacity: 0.55;
}
.mtl .node {
  width: 36px;
  height: 36px;
}
.mtl .node--current {
  width: 42px;
  height: 42px;
  font-weight: 700;
  box-shadow: 0 0 0 4px #ddeae0;
  margin-left: -3px;
}
.mtl .ucard {
  padding: 10px 12px;
}
.ucard__t {
  font-size: 13px;
  font-weight: 600;
}
.mtl__item--dim .ucard__t {
  font-weight: 600;
}
.ucard--done .ucard__t {
  color: #8a938d;
}
.ucard__d {
  font-size: 10.5px;
  color: var(--text-faint);
}
.mtl .ucard__tag {
  font-size: 8px;
  padding: 1px 6px;
}
.foot {
  padding: 12px 22px 20px;
  border-top: 1px solid var(--border);
}

/* ================= DESKTOP (dashboard) ================= */
.dash {
  height: 880px;
  max-height: 88vh;
  color: var(--text);
}
.side {
  width: 236px;
  flex: 0 0 auto;
  background: #fff;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 24px 0;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 24px 30px;
}
.brand__mark {
  width: 26px;
  height: 26px;
  background: var(--green);
}
.brand__name {
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 600;
}
.snav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 12px;
}
.snav__item {
  padding: 11px 14px;
  font-size: 14px;
  color: var(--text-soft);
  border-left: 3px solid transparent;
}
.snav__item--on {
  color: var(--green);
  font-weight: 600;
  background: var(--green-wash);
  border-left-color: var(--green);
}
.suser {
  margin: auto 12px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 12px 0;
  border-top: 1px solid var(--border-hair);
}
.suser__avatar {
  width: 36px;
  height: 36px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 16px;
}
.suser__name {
  font-size: 13px;
  font-weight: 600;
}
.suser__role {
  font-size: 11px;
  color: var(--text-faint);
}
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}
.dhead {
  height: 70px;
  flex: 0 0 auto;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: #fff;
}
.dhead__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.dhead__title {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
}
.dhead__stats {
  display: flex;
  align-items: center;
  gap: 22px;
}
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
  color: #c77700;
}
.stat__ico--xp {
  background: var(--green-wash);
  color: var(--green);
  font-size: 11px;
  font-weight: 700;
}
.dbody {
  flex: 1;
  overflow: hidden;
  padding: 32px;
  display: flex;
  gap: 28px;
}
.dmain {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.dbanner {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 24px 26px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.dbanner__badge {
  width: 76px;
  height: 76px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.dbanner__num {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  line-height: 1;
}
.dbanner__lbl {
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--green-mint);
  text-transform: uppercase;
}
.dbanner__mid {
  flex: 1;
}
.dbanner__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.7;
}
.dbanner__title {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  margin: 4px 0;
}
.dbanner__desc {
  font-size: 13px;
  opacity: 0.85;
}
.dbanner__desc b {
  color: var(--green-mint);
}
.dbanner__cta {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 15px 26px;
  flex: 0 0 auto;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
}
.dtl-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 26px 0 14px;
}
.dtl {
  flex: 1;
  overflow: hidden;
  position: relative;
}
.dtl__line {
  position: absolute;
  left: 19px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: #e0e5e1;
}
.dtl__item {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 12px;
  position: relative;
}
.dtl__item--dim {
  opacity: 0.55;
}
.dtl .node {
  width: 40px;
  height: 40px;
}
.dtl .node--current {
  width: 46px;
  height: 46px;
  font-weight: 700;
  box-shadow: 0 0 0 5px #ddeae0;
  margin-left: -3px;
}
.dtl .ucard {
  padding: 12px 15px;
}
.dtl .ucard__t {
  font-size: 14px;
}
.ucard--done .ucard__t {
  color: #8a938d;
}
.dtl .ucard__d {
  font-size: 11.5px;
}
.dtl .ucard__tag {
  font-size: 9px;
  padding: 2px 7px;
}
.rail {
  width: 300px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rcard {
  background: #fff;
  border: 1px solid var(--border);
  padding: 18px;
}
.rcard__h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 12px;
}
.rrow {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid var(--border-hair);
  font-size: 13px;
}
.rrow__k {
  color: var(--text-soft);
}
.rrow__v {
  font-weight: 600;
}
.rnote {
  background: #f0f5f2;
  padding: 16px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #2e5647;
}
.rgoal-t {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 6px;
}
.rgoal-d {
  font-size: 12.5px;
  color: var(--text-soft);
  line-height: 1.5;
}
.rgoal-d b {
  color: var(--ink);
}
</style>
