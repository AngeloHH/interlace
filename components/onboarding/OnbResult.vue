<script setup lang="ts">
// Onboarding 17 · Your result (light). Level + skills + route kickoff.
defineEmits<{ continue: [] }>()

const skills = [
  { name: 'Manejo de objeciones', tag: 'Fuerte', pct: 82, tone: 'ok' },
  { name: 'Descubrimiento', tag: 'Sólido', pct: 64, tone: 'mid' },
  { name: 'Cierre', tag: 'A mejorar', pct: 38, tone: 'bad' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <div class="screen">
      <div class="body">
        <div class="eyebrow">Tu punto de partida</div>
        <div class="level">
          <div class="level__badge">
            <div class="level__num">4</div>
            <div class="level__lbl">Nivel</div>
          </div>
          <div>
            <div class="level__name">Intermedio</div>
            <div class="level__desc">Mejor que el 60% de los SDR nuevos</div>
          </div>
        </div>

        <div class="skills-h">Cómo saliste</div>
        <div class="skills">
          <div v-for="s in skills" :key="s.name" class="skill">
            <div class="skill__row">
              <span class="skill__name">{{ s.name }}</span>
              <span class="skill__tag" :class="`skill__tag--${s.tone}`">{{ s.tag }}</span>
            </div>
            <div class="skill__bar">
              <div class="skill__fill" :class="{ 'skill__fill--bad': s.tone === 'bad' }" :style="{ width: s.pct + '%' }" />
            </div>
          </div>
        </div>

        <div class="note">Empezarás en la <b>Unidad 3</b>, saltándote lo que ya dominas. Tu foco: <b>cerrar</b>.</div>
      </div>
      <div class="foot">
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Ver mi ruta personalizada</button>
      </div>
    </div>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__body">
        <div class="pc__inner">
          <div class="pc__eyebrow">Tu punto de partida</div>
          <div class="pc__level">
            <div class="pc__badge">
              <div class="pc__badge-num">4</div>
              <div class="pc__badge-lbl">Nivel</div>
            </div>
            <div>
              <div class="pc__level-name">Intermedio</div>
              <div class="pc__level-desc">Empiezas mejor que el 60% de los SDR nuevos de tu industria.</div>
            </div>
          </div>
          <div class="pc__cols">
            <div class="pc__skills">
              <div class="pc__skills-h">Cómo saliste</div>
              <div v-for="s in skills" :key="s.name" class="pc__skill">
                <div class="pc__skill-row">
                  <span class="pc__skill-name">{{ s.name }}</span>
                  <span class="pc__skill-tag" :class="`pc__skill-tag--${s.tone}`">{{ s.tag }}</span>
                </div>
                <div class="pc__skill-bar">
                  <div class="pc__skill-fill" :class="{ 'pc__skill-fill--bad': s.tone === 'bad' }" :style="{ width: s.pct + '%' }" />
                </div>
              </div>
            </div>
            <div class="pc__route">
              <div class="pc__route-kicker">Tu ruta arranca en</div>
              <div class="pc__route-title">Unidad 3 · Objeciones</div>
              <div class="pc__route-desc">
                Saltamos lo que ya dominas. Tu foco principal será <b>cerrar</b>.
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer class="pc__foot">
        <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Ver mi ruta personalizada</button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.screen {
  min-height: 100vh;
  background: var(--paper);
  color: var(--text);
  display: flex;
  flex-direction: column;
}
.body {
  flex: 1;
  padding: 26px 24px 8px;
  display: flex;
  flex-direction: column;
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green);
}
.level {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 14px;
}
.level__badge {
  width: 88px;
  height: 88px;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.level__num {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  line-height: 1;
}
.level__lbl {
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--green-mint);
  margin-top: 2px;
  text-transform: uppercase;
}
.level__name {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.1;
}
.level__desc {
  font-size: 13px;
  color: var(--text-soft);
  margin-top: 3px;
}
.skills-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 22px 0 10px;
}
.skills {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.skill__row {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  margin-bottom: 4px;
}
.skill__name {
  font-weight: 600;
}
.skill__tag--ok {
  color: var(--green);
  font-weight: 600;
}
.skill__tag--mid {
  color: var(--text-soft);
}
.skill__tag--bad {
  color: var(--danger);
}
.skill__bar {
  height: 6px;
  background: var(--border);
}
.skill__fill {
  height: 100%;
  background: var(--green);
}
.skill__fill--bad {
  background: var(--danger);
}
.note {
  margin-top: 18px;
  background: #f0f5f2;
  padding: 13px 15px;
  font-size: 12.5px;
  line-height: 1.55;
  color: #2e5647;
}
.foot {
  padding: 12px 22px 20px;
  border-top: 1px solid var(--border);
}

/* ---- desktop ---- */
.pc {
  flex-direction: column;
}
.pc__body {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 48px 40px;
  overflow: hidden;
}
.pc__inner {
  width: 900px;
  max-width: 100%;
}
.pc__eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green);
}
.pc__level {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-top: 18px;
}
.pc__badge {
  width: 120px;
  height: 120px;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.pc__badge-num {
  font-family: var(--font-serif);
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
}
.pc__badge-lbl {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--green-mint);
  margin-top: 3px;
  text-transform: uppercase;
}
.pc__level-name {
  font-family: var(--font-serif);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.05;
}
.pc__level-desc {
  font-size: 15px;
  color: var(--text-soft);
  margin-top: 6px;
}
.pc__cols {
  display: flex;
  gap: 24px;
  margin-top: 34px;
}
.pc__skills {
  flex: 1;
}
.pc__skills-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 14px;
}
.pc__skill {
  margin-bottom: 14px;
}
.pc__skill-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 5px;
}
.pc__skill-name {
  font-weight: 600;
}
.pc__skill-tag--ok {
  color: var(--green);
  font-weight: 600;
}
.pc__skill-tag--mid {
  color: var(--text-soft);
}
.pc__skill-tag--bad {
  color: var(--danger);
}
.pc__skill-bar {
  height: 8px;
  background: var(--border);
}
.pc__skill-fill {
  height: 100%;
  background: var(--green);
}
.pc__skill-fill--bad {
  background: var(--danger);
}
.pc__route {
  width: 340px;
  flex: 0 0 auto;
  background: var(--ink);
  color: #fff;
  padding: 24px;
}
.pc__route-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green-mint);
}
.pc__route-title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  margin: 8px 0 6px;
}
.pc__route-desc {
  font-size: 13px;
  color: var(--text-on-dark);
  line-height: 1.55;
}
.pc__route-desc b {
  color: #fff;
}
.pc__foot {
  border-top: 1px solid var(--border);
  padding: 20px 40px;
  display: flex;
  justify-content: center;
  background: #fff;
}
</style>
