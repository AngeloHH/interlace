<script setup lang="ts">
// Team · list (formerly "Summary"). Team KPIs + members as "streak bars"
// (04). Tapping a member opens their management at /team/[id] (#53).
const { team } = useTeam()

const kpis = [
  { label: 'Precisión media', value: '86%', delta: '▲4', tone: 'up' },
  { label: 'Activos hoy', value: '9', suffix: '/12' },
  { label: 'Meta semanal', value: '75%', delta: '▲', tone: 'up' },
  { label: 'En riesgo', value: '2', suffix: 'personas', dark: true },
]

const chipClass = (s: Status) =>
  s === 'ok' ? 'chip-ok' : s === 'warn' ? 'chip-warn' : 'chip-risk'
const metaPct = (m: Member) =>
  m.metaTotal ? Math.round((m.metaDone / m.metaTotal) * 100) + '%' : '0%'
</script>

<template>
  <AppTopBar eyebrow="Equipo Ventas B2B · 12 personas" title="Equipo" />

  <div class="home">
    <div class="home__main">
      <!-- KPIs -->
      <div class="kpis">
        <div v-for="kpi in kpis" :key="kpi.label" class="kpi" :class="{ 'kpi--dark': kpi.dark }">
          <div class="kpi__label">{{ kpi.label }}</div>
          <div class="kpi__value">
            <span class="kpi__num">
              {{ kpi.value }}<span v-if="kpi.suffix" class="kpi__suffix">{{ kpi.suffix }}</span>
            </span>
            <span v-if="kpi.delta" class="kpi__delta">{{ kpi.delta }}</span>
          </div>
        </div>
      </div>

      <div class="section-head">
        <span class="eyebrow">Salud del equipo · toca a alguien para administrar</span>
      </div>

      <!-- each member is a link to their management view -->
      <div class="team">
        <NuxtLink
          v-for="m in team"
          :key="m.id"
          :to="`/team/${m.id}`"
          class="strip"
          :class="{ 'strip--dim': m.status === 'risk' }"
        >
          <div class="strip__id">
            <div class="strip__avatar">{{ m.initials }}</div>
            <div class="strip__who">
              <div class="strip__name">{{ m.name }}</div>
              <div class="strip__route">{{ m.route }}</div>
            </div>
          </div>

          <div class="strip__metrics">
            <div class="metric metric--streak">
              <span class="fire"><AppIcon name="local_fire_department" :size="16" /></span>
              <div>
                <div class="metric__val">{{ m.streak ? m.streak + ' días' : '—' }}</div>
                <div class="metric__lbl">racha</div>
              </div>
            </div>
            <span class="vsep" />
            <div class="metric metric--goal">
              <div class="goal__head">
                <span>Meta diaria</span><span>{{ m.metaDone }}/{{ m.metaTotal }}</span>
              </div>
              <div class="goal__bar"><div class="goal__fill" :style="{ width: metaPct(m) }" /></div>
            </div>
            <span class="vsep" />
            <div class="metric metric--xp">
              <span class="xp">XP</span>{{ m.xp.toLocaleString('es') }}
            </div>
            <span class="vsep" />
            <div class="metric metric--status">
              <span class="prec" :class="m.tone === 'ok' ? 'prec--ok' : 'prec--bad'">{{ m.precision }}</span>
              <span class="chip" :class="chipClass(m.status)">{{ m.statusLabel }}</span>
              <span class="strip__go">›</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- right rail -->
    <aside class="rail">
      <div class="card alert">
        <div class="alert__kicker">Alerta de coaching</div>
        <div class="alert__title">3 personas fallan la misma objeción</div>
        <p class="alert__body">"Competidor más barato" tiene 41% de acierto en el equipo.</p>
        <button class="btn btn-primary btn-block">Asignar lección al equipo</button>
      </div>

      <div class="challenge">
        <div class="challenge__kicker">Reto de equipo</div>
        <div class="challenge__title">240 lecciones en grupo</div>
        <div class="bar"><div class="bar__fill" style="width: 89%" /></div>
        <div class="challenge__meta">214 / 240 · faltan 26</div>
      </div>

      <div class="card quick">
        <div class="eyebrow quick__kicker">Acciones rápidas</div>
        <a class="quick__item" href="#"><span>☰</span>Crear ruta asignada</a>
        <a class="quick__item" href="#"><AppIcon name="rate_review" :size="16" />Revisar llamadas del equipo</a>
        <a class="quick__item quick__item--last" href="#"><AppIcon name="add" :size="16" />Invitar miembro</a>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.home {
  flex: 1;
  overflow: auto;
  padding: 28px 32px;
  display: flex;
  gap: 24px;
}
.home__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* KPIs */
.kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
.kpi {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px 18px;
}
.kpi--dark {
  background: var(--ink);
  color: #fff;
  border-color: var(--ink);
}
.kpi__label {
  font-size: 11px;
  color: var(--text-faint);
  letter-spacing: 0.04em;
}
.kpi--dark .kpi__label {
  color: #f0a9a0;
}
.kpi__value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 4px;
}
.kpi__num {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
}
.kpi--dark .kpi__num {
  color: #f0a9a0;
}
.kpi__suffix {
  font-size: 16px;
  color: var(--text-faint);
}
.kpi--dark .kpi__suffix {
  color: var(--text-on-dark);
  font-size: 12px;
}
.kpi__delta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--green);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 24px 0 12px;
}

/* team list: each member is a linked "streak bar" (04) */
.team {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.strip {
  display: flex;
  align-items: center;
  gap: 18px;
  background: #fff;
  border: 1px solid var(--border);
  padding: 12px 18px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.strip:hover {
  border-color: var(--green);
  box-shadow: 0 6px 18px -12px rgba(20, 24, 26, 0.4);
}
.strip--dim {
  opacity: 0.85;
}
.strip__id {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 210px;
  flex: 0 0 auto;
  min-width: 0;
}
.strip__avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #c9d6cf;
  color: #2e5647;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex: 0 0 auto;
}
.strip__name {
  font-size: 13.5px;
  font-weight: 600;
}
.strip__route {
  font-size: 11px;
  color: var(--text-faint);
}
.strip__metrics {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 18px;
}
.vsep {
  width: 1px;
  height: 28px;
  background: var(--border-hair);
  flex: 0 0 auto;
}
.metric {
  display: flex;
  align-items: center;
}
.metric--streak {
  gap: 8px;
}
.fire {
  color: var(--warn-strong);
  font-size: 16px;
}
.metric__val {
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}
.metric__lbl {
  font-size: 10px;
  color: var(--text-faint);
  margin-top: 2px;
}
.metric--goal {
  flex-direction: column;
  align-items: stretch;
  width: 150px;
  flex: 0 0 auto;
}
.goal__head {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--text-faint);
  margin-bottom: 3px;
}
.goal__bar {
  height: 6px;
  background: #edeeea;
}
.goal__fill {
  height: 100%;
  background: var(--green);
}
.metric--xp {
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
}
.xp {
  width: 22px;
  height: 22px;
  background: var(--info-wash);
  color: var(--info);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex: 0 0 auto;
}
.metric--status {
  gap: 10px;
  margin-left: auto;
}
.prec {
  font-size: 13px;
  font-weight: 600;
}
.prec--ok {
  color: var(--green);
}
.prec--bad {
  color: var(--danger);
}
.strip__go {
  color: var(--text-faint);
  font-size: 18px;
}

/* right rail */
.rail {
  width: 300px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.alert {
  border-top: 3px solid var(--danger);
  padding: 18px;
}
.alert__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--danger);
  text-transform: uppercase;
}
.alert__title {
  font-size: 14px;
  font-weight: 600;
  margin: 8px 0 5px;
}
.alert__body {
  font-size: 12px;
  color: var(--text-soft);
  line-height: 1.5;
  margin: 0 0 12px;
}
.challenge {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 18px;
}
.challenge__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--green-sage);
  text-transform: uppercase;
}
.challenge__title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 600;
  margin: 4px 0 10px;
}
.bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.18);
}
.bar__fill {
  height: 100%;
  background: var(--green-sage);
}
.challenge__meta {
  font-size: 11px;
  color: var(--text-on-dark);
  margin-top: 7px;
}
.quick {
  padding: 18px;
}
.quick__kicker {
  margin-bottom: 10px;
  display: block;
}
.quick__item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-hair);
  color: var(--text);
  text-decoration: none;
}
.quick__item span {
  color: var(--green);
}
.quick__item--last {
  border-bottom: none;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 899px) {
  .home {
    flex-direction: column;
    padding: 18px 16px;
    gap: 18px;
  }
  .kpis {
    grid-template-columns: 1fr 1fr;
  }
  .kpi__num {
    font-size: 26px;
  }
  .strip {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  .strip__id {
    width: auto;
  }
  .strip__metrics {
    flex-wrap: wrap;
    gap: 12px;
  }
  .metric--status {
    margin-left: 0;
  }
  .rail {
    width: 100%;
  }
}
</style>
