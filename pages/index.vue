<script setup lang="ts">
// Home · Profile with LATERAL subnav (same pattern as Práctica / Organización / Ruta).
//   · Resumen  → profile dashboard (design #40)
//   · Cuenta / Seguridad / Pagos / Notificaciones → profile settings
const tabs = ['Resumen', 'Cuenta', 'Seguridad', 'Pagos y facturación', 'Notificaciones']
const active = ref('Resumen')

/* ===== Summary (dashboard) ===== */
const perf = [
  { v: '89%', l: 'Precisión media', ok: true },
  { v: '14', l: 'Objeciones dominadas' },
  { v: '63', l: 'Llamadas practicadas' },
  { v: 'Top 18%', l: 'En tu sector', ok: true },
]
const skills = [
  { name: 'Manejo de objeciones', tag: 'Fuerte', pct: 82, tone: 'ok' },
  { name: 'Descubrimiento', tag: 'Sólido', pct: 64, tone: 'mid' },
  { name: 'Cierre', tag: 'A mejorar', pct: 38, tone: 'bad' },
]
const certs = [
  { name: 'Llamada en frío', state: 'Obtenida', icon: 'workspace_premium', st: 'done' },
  { name: 'Manejo de objeciones', state: '60%', icon: 'workspace_premium', st: 'progress' },
  { name: 'Cierre consultivo', state: 'Bloqueado', icon: 'lock', st: 'locked' },
]
const badges = [
  { icon: 'shield', color: '#C79A2E', name: 'Rompe-objeciones' },
  { icon: 'hearing', color: '#14795A', name: 'Oído fino' },
  { icon: 'bolt', color: '#2563C9', name: 'Racha 10' },
  { icon: 'lock', color: '#B8BFB9', name: 'Cierre x5', locked: true },
]
const content = [
  { icon: 'menu_book', name: 'Biblioteca de objeciones', meta: '28 · 6 personalizadas' },
  { icon: 'description', name: 'Banco de scripts', meta: '15 plantillas guardadas' },
  { icon: 'voicemail', name: 'Buzones de voz', meta: '9 grabados' },
  { icon: 'edit_note', name: 'Notas guardadas', meta: '41 de llamadas' },
]
const levels = ['#E0E5E1', '#CFE0D8', '#8FBBA8', '#4E9C7D', '#14795A']
const heatmap = [
  [1, 2, 3, 4, 0, 2, 4],
  [3, 4, 2, 1, 4, 3, 0],
  [4, 4, 3, 2, 4, 1, 3],
  [2, 3, 4, 4, 2, 3, 4],
  [1, 2, 3, 0, 4, 3, 2],
  [4, 3, 4, 2, 4, 4, 3],
  [3, 1, 2, 4, 3, 0, 4],
  [2, 4, 3, 4, 2, 3, 4],
  [4, 3, 1, 2, 4, 4, 3],
  [3, 4, 4, 2, 3, 4, 2],
]

/* ===== Settings ===== */
const account = reactive({
  username: 'ana.torres',
  name: 'Ana Torres',
  email: 'ana.torres@empresa.com',
  phone: '+34 600 123 456',
  language: 'Español',
  timezone: 'Europe/Madrid (GMT+1)',
})
// multi-select roles (single column, onboarding style)
const accountRoles = reactive([
  { name: 'SDR · Prospección', sub: 'Abrir puertas y calificar', on: true },
  { name: 'Ejecutivo de cierre', sub: 'Negociar y cerrar', on: true },
  { name: 'Soporte / Customer Success', sub: 'Retener y hacer crecer', on: false },
  { name: 'Cobranza', sub: 'Acuerdos y promesas de pago', on: false },
  { name: 'Account Manager', sub: 'Gestionar y renovar cuentas', on: false },
  { name: 'Business Development', sub: 'Alianzas y nuevos mercados', on: false },
])
const roleQuery = ref('')
const filteredRoles = computed(() => {
  const q = roleQuery.value.trim().toLowerCase()
  if (!q) return accountRoles
  return accountRoles.filter((r) => (r.name + ' ' + r.sub).toLowerCase().includes(q))
})
const security = reactive({ current: '', newPass: '', confirm: '', twoFactor: true })
const sessions = [
  { device: 'MacBook Pro · Chrome', loc: 'Madrid, ES', when: 'Ahora mismo', current: true },
  { device: 'iPhone 15 · App', loc: 'Madrid, ES', when: 'Hace 2 h', current: false },
  { device: 'Windows · Edge', loc: 'Barcelona, ES', when: 'Hace 3 días', current: false },
]
const plan = { name: 'Pro', price: '29 €/mes', renewPass: '12 ago 2026' }
const card = reactive({ brand: 'Visa', num: '•••• •••• •••• 4242', exp: '08 / 27' })
const billing = reactive({ company: 'Nordic Ltd', nif: 'B-12345678', address: 'Calle Mayor 10, 28013 Madrid' })
const invoices = [
  { date: '12 jul 2026', concept: 'Plan Pro · mensual', amount: '29,00 €', status: 'Pagada' },
  { date: '12 jun 2026', concept: 'Plan Pro · mensual', amount: '29,00 €', status: 'Pagada' },
  { date: '12 may 2026', concept: 'Plan Pro · mensual', amount: '29,00 €', status: 'Pagada' },
]
const notifications = reactive([
  { k: 'email', t: 'Correos de resumen', d: 'Un resumen de tu actividad y progreso.', on: true },
  { k: 'push', t: 'Notificaciones push', d: 'Recordatorios de práctica y rachas.', on: true },
  { k: 'coach', t: 'Feedback del coach', d: 'Cuando tu coach revisa una llamada.', on: true },
  { k: 'semana', t: 'Reporte semanal', d: 'Cada lunes con tus métricas de la semana.', on: true },
  { k: 'producto', t: 'Novedades del producto', d: 'Nuevas funciones y consejos de Cadencia.', on: false },
])
</script>

<template>
  <AppTopBar eyebrow="Tu perfil" title="Ana Torres" />

  <div class="home">
    <AppSubnav v-model="active" :items="tabs" />

    <div class="home__scroll">
      <!-- ===== SUMMARY ===== -->
      <div v-if="active === 'Resumen'" class="body">
        <!-- identity -->
        <div class="idcard">
          <div class="idcard__avatar">A</div>
          <div class="idcard__info">
            <div class="idcard__name">Ana Torres</div>
            <div class="idcard__sub">SDR + Ejecutivo de cierre · Ventas B2B · Liga Oro</div>
            <div class="idcard__bar"><div class="idcard__fill" style="width: 82%" /></div>
            <div class="idcard__lvl">Nivel 7 · Negociador — 520 XP para Nivel 8</div>
          </div>
          <div class="idcard__stats">
            <div><div class="idcard__stat idcard__stat--gold">12</div><div class="idcard__statl">Racha</div></div>
            <div><div class="idcard__stat">2,480</div><div class="idcard__statl">XP Total</div></div>
            <div><div class="idcard__stat idcard__stat--mint">#4</div><div class="idcard__statl">Liga</div></div>
          </div>
        </div>

        <!-- performance + skills -->
        <div class="row">
          <div class="row__grow">
            <div class="mono-h">Desempeño</div>
            <div class="perf">
              <div v-for="p in perf" :key="p.l" class="perf__card">
                <div class="perf__v" :class="{ 'perf__v--ok': p.ok }">{{ p.v }}</div>
                <div class="perf__l">{{ p.l }}</div>
              </div>
            </div>
          </div>
          <div class="row__side">
            <div class="mono-h">Habilidades</div>
            <div class="card skills">
              <div v-for="s in skills" :key="s.name" class="skill">
                <div class="skill__row">
                  <span class="skill__name">{{ s.name }}</span>
                  <span class="skill__tag" :class="`skill__tag--${s.tone}`">{{ s.tag }}</span>
                </div>
                <div class="skill__bar"><div class="skill__fill" :class="{ 'skill__fill--bad': s.tone === 'bad' }" :style="{ width: s.pct + '%' }" /></div>
              </div>
            </div>
          </div>
        </div>

        <!-- certifications + badges -->
        <div class="row">
          <div class="row__grow">
            <div class="section-head"><span class="mono-h">Certificaciones</span><NuxtLink to="/certifications" class="link">Ver todas</NuxtLink></div>
            <div class="certs">
              <div v-for="c in certs" :key="c.name" class="cert" :class="{ 'cert--dim': c.st !== 'done' }">
                <div class="cert__icon" :class="`cert__icon--${c.st}`">
                  <AppIcon :name="c.icon" :size="20" />
                </div>
                <div class="cert__name">{{ c.name }}</div>
                <div class="cert__state" :class="{ 'cert__state--done': c.st === 'done' }">{{ c.state }}</div>
              </div>
            </div>
          </div>
          <div class="row__side">
            <div class="mono-h">Insignias</div>
            <div class="badges">
              <div v-for="b in badges" :key="b.name" class="badge" :class="{ 'badge--dim': b.locked }">
                <div class="badge__icon" :style="{ color: b.color }">
                  <AppIcon :name="b.icon" :size="22" />
                </div>
                <div class="badge__name">{{ b.name }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- content acumulado -->
        <div>
          <div class="mono-h">Tu contenido acumulado</div>
          <div class="content">
            <div v-for="c in content" :key="c.name" class="citem">
              <div class="citem__icon"><AppIcon :name="c.icon" :size="22" /></div>
              <div class="citem__name">{{ c.name }}</div>
              <div class="citem__meta">{{ c.meta }}</div>
            </div>
          </div>
        </div>

        <!-- activity heatmap -->
        <div>
          <div class="section-head"><span class="mono-h">Actividad · últimas 10 semanas</span><span class="muted">Mejor racha: 19 días</span></div>
          <div class="card heat">
            <div v-for="(week, i) in heatmap" :key="i" class="heat__col">
              <span v-for="(lvl, j) in week" :key="j" class="heat__cell" :style="{ background: levels[lvl] }" />
            </div>
            <div class="heat__legend">
              menos
              <span class="heat__key" style="background: #e0e5e1" />
              <span class="heat__key" style="background: #8fbba8" />
              <span class="heat__key" style="background: #14795a" />
              más
            </div>
          </div>
        </div>
      </div>

      <!-- ===== ACCOUNT ===== -->
      <div v-else-if="active === 'Cuenta'" class="setwrap setwrap--wide">
        <div class="cuenta">
          <div class="cuenta__main">
            <div class="setsect__head">
              <h3 class="setsect__title">Datos personales</h3>
              <p class="setsect__sub">Cómo apareces en Cadencia y cómo te contactamos.</p>
            </div>
            <div class="avatarrow">
              <div class="avatarrow__pic">A</div>
              <div>
                <button class="btn btn-ghost btn-sm">Cambiar foto</button>
                <div class="fhint">JPG o PNG, máx. 2 MB.</div>
              </div>
            </div>
            <div class="grid2">
              <label class="field"><span class="field__l">Username</span><input v-model="account.username" class="input" /></label>
              <label class="field"><span class="field__l">Nombre completo</span><input v-model="account.name" class="input" /></label>
              <label class="field"><span class="field__l">Correo electrónico</span><input v-model="account.email" class="input" type="email" /></label>
              <label class="field"><span class="field__l">Teléfono</span><input v-model="account.phone" class="input" /></label>
              <label class="field"><span class="field__l">Idioma</span><input v-model="account.language" class="input" /></label>
              <label class="field"><span class="field__l">Zona horaria</span><input v-model="account.timezone" class="input" /></label>
            </div>
            <div class="setfoot">
              <button class="btn btn-ghost">Cancelar</button>
              <button class="btn btn-primary">Guardar cambios</button>
            </div>
          </div>

          <aside class="cuenta__side">
            <div class="setsect__head">
              <h3 class="setsect__title">Tus roles</h3>
              <p class="setsect__sub">Elige los que apliquen — puedes tener más de uno.</p>
            </div>
            <div class="rolesearch">
              <span class="rolesearch__icon"><AppIcon name="search" :size="16" /></span>
              <input v-model="roleQuery" class="rolesearch__input" placeholder="Buscar rol…" />
            </div>
            <div class="rolelist">
              <button
                v-for="r in filteredRoles"
                :key="r.name"
                class="opt"
                :class="{ 'opt--on': r.on }"
                @click="r.on = !r.on"
              >
                <span class="opt__box">{{ r.on ? '✓' : '' }}</span>
                <span class="opt__meta">
                  <span class="opt__name">{{ r.name }}</span>
                  <span class="opt__sub">{{ r.sub }}</span>
                </span>
              </button>
              <div v-if="!filteredRoles.length" class="rolelist__empty">Sin roles que coincidan con "{{ roleQuery }}".</div>
            </div>
          </aside>
        </div>
      </div>

      <!-- ===== SECURITY ===== -->
      <div v-else-if="active === 'Seguridad'" class="setwrap">
        <div class="setsect__head">
          <h3 class="setsect__title">Contraseña</h3>
          <p class="setsect__sub">Usa una contraseña larga y única para tu cuenta.</p>
        </div>
        <div class="grid2">
          <label class="field field--full"><span class="field__l">Contraseña actual</span><input v-model="security.current" class="input" type="password" placeholder="••••••••" /></label>
          <label class="field"><span class="field__l">Nueva contraseña</span><input v-model="security.newPass" class="input" type="password" /></label>
          <label class="field"><span class="field__l">Confirmar nueva</span><input v-model="security.confirm" class="input" type="password" /></label>
        </div>
        <div class="setfoot"><button class="btn btn-primary">Actualizar contraseña</button></div>

        <div class="divider" />
        <div class="rowtoggle">
          <div>
            <div class="dz__t">Verificación en dos pasos</div>
            <div class="setsect__sub">Añade un código de un solo uso al iniciar sesión.</div>
          </div>
          <button class="switch" :class="{ 'switch--on': security.twoFactor }" @click="security.twoFactor = !security.twoFactor" aria-label="Verificación en dos pasos"><span class="switch__dot" /></button>
        </div>

        <div class="divider" />
        <div class="setsect__head"><h3 class="setsect__title">Sesiones activas</h3></div>
        <div class="sesion" v-for="s in sessions" :key="s.device">
          <div>
            <div class="sesion__disp">{{ s.device }}<span v-if="s.current" class="chip chip--ok">Este dispositivo</span></div>
            <div class="sesion__meta">{{ s.loc }} · {{ s.when }}</div>
          </div>
          <button v-if="!s.current" class="btn btn-ghost btn-sm">Cerrar sesión</button>
        </div>

        <div class="divider" />
        <div class="setsect__head"><h3 class="setsect__title setsect__title--danger">Zona sensible</h3><p class="setsect__sub">Acciones sobre tus datos personales. No se pueden deshacer.</p></div>
        <div class="rowtoggle">
          <div><div class="dz__t">Descargar mis datos</div><div class="setsect__sub">Un archivo con tu perfil, llamadas y progreso.</div></div>
          <button class="btn btn-ghost btn-sm">Solicitar</button>
        </div>
        <div class="rowtoggle">
          <div><div class="dz__t dz__t--danger">Eliminar cuenta</div><div class="setsect__sub">Borra permanentemente tu cuenta y todos tus datos.</div></div>
          <button class="btn btn-danger btn-sm">Eliminar</button>
        </div>
      </div>

      <!-- ===== PAYMENTS & BILLING ===== -->
      <div v-else-if="active === 'Pagos y facturación'" class="setwrap">
        <div class="plan">
          <div>
            <div class="mono-k">Plan actual</div>
            <div class="plan__name">Cadencia {{ plan.name }}</div>
            <div class="plan__meta">{{ plan.price }} · se renueva el {{ plan.renews }}</div>
          </div>
          <div class="plan__actions">
            <button class="btn btn-ghost btn-sm">Cambiar de plan</button>
            <button class="btn btn-ghost btn-sm">Cancelar</button>
          </div>
        </div>

        <div class="divider" />
        <div class="setsect__head"><h3 class="setsect__title">Método de pago</h3><p class="setsect__sub">Se cargará automáticamente en cada renovación.</p></div>
        <div class="rowtoggle">
          <div class="pay">
            <div class="pay__brand">{{ card.brand }}</div>
            <div><div class="pay__num">{{ card.num }}</div><div class="setsect__sub">Caduca {{ card.exp }}</div></div>
          </div>
          <button class="btn btn-ghost btn-sm">Editar</button>
        </div>
        <button class="btn btn-ghost btn-sm addcard"><AppIcon name="add" :size="16" />Añadir método de pago</button>

        <div class="divider" />
        <div class="setsect__head"><h3 class="setsect__title">Datos de facturación</h3></div>
        <div class="grid2">
          <label class="field"><span class="field__l">Empresa</span><input v-model="billing.company" class="input" /></label>
          <label class="field"><span class="field__l">NIF / CIF</span><input v-model="billing.nif" class="input" /></label>
          <label class="field field--full"><span class="field__l">Dirección fiscal</span><input v-model="billing.address" class="input" /></label>
        </div>
        <div class="setfoot"><button class="btn btn-primary">Guardar</button></div>

        <div class="divider" />
        <div class="setsect__head"><h3 class="setsect__title">Historial de facturas</h3></div>
        <div class="fact" v-for="f in invoices" :key="f.date">
          <div class="fact__main"><div class="fact__concept">{{ f.concept }}</div><div class="setsect__sub">{{ f.date }}</div></div>
          <span class="chip chip--ok">{{ f.status }}</span>
          <span class="fact__imp">{{ f.amount }}</span>
          <button class="btn btn-ghost btn-sm">PDF</button>
        </div>
      </div>

      <!-- ===== NOTIFICATIONS ===== -->
      <div v-else class="setwrap">
        <div class="setsect__head"><h3 class="setsect__title">Notificaciones</h3><p class="setsect__sub">Elige qué quieres recibir y por dónde.</p></div>
        <div class="rowtoggle" v-for="n in notifications" :key="n.k">
          <div><div class="dz__t">{{ n.t }}</div><div class="setsect__sub">{{ n.d }}</div></div>
          <button class="switch" :class="{ 'switch--on': n.on }" @click="n.on = !n.on" :aria-label="n.t"><span class="switch__dot" /></button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* layout con subnav lateral (AppSubnav) */
.home {
  flex: 1;
  overflow: hidden;
  display: flex;
}
.home__scroll {
  flex: 1;
  overflow: auto;
  min-width: 0;
}

.body {
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 12px;
  display: block;
}
.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
}
.link {
  font-size: 12px;
  color: var(--green);
  font-weight: 600;
  text-decoration: none;
}
.muted {
  font-size: 12px;
  color: var(--text-soft);
}

/* identity */
.idcard {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 26px 28px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.idcard__avatar {
  width: 82px;
  height: 82px;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
  flex: 0 0 auto;
}
.idcard__info {
  flex: 1;
  min-width: 0;
}
.idcard__name {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
}
.idcard__sub {
  font-size: 13px;
  color: var(--text-on-dark);
  margin-top: 3px;
}
.idcard__bar {
  margin-top: 12px;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  max-width: 340px;
}
.idcard__fill {
  height: 100%;
  background: var(--green-sage);
}
.idcard__lvl {
  font-size: 11.5px;
  color: var(--text-on-dark);
  margin-top: 6px;
}
.idcard__stats {
  display: flex;
  gap: 26px;
  text-align: center;
  flex: 0 0 auto;
}
.idcard__stat {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
}
.idcard__stat--gold {
  color: #ffb84d;
}
.idcard__stat--mint {
  color: var(--green-mint);
}
.idcard__statl {
  font-size: 10px;
  color: var(--text-on-dark);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* filas de dos columnas */
.row {
  display: flex;
  gap: 22px;
}
.row__grow {
  flex: 1;
  min-width: 0;
}
.row__side {
  width: 420px;
  flex: 0 0 auto;
}

/* performance */
.perf {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.perf__card {
  background: #fff;
  border: 1px solid var(--border);
  padding: 16px;
}
.perf__v {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
}
.perf__v--ok {
  color: var(--green);
}
.perf__l {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 2px;
  text-transform: uppercase;
}

/* skills */
.skills {
  padding: 18px;
}
.skill {
  margin-bottom: 12px;
}
.skill:last-child {
  margin-bottom: 0;
}
.skill__row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 5px;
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
  height: 7px;
  background: var(--border);
}
.skill__fill {
  height: 100%;
  background: var(--green);
}
.skill__fill--bad {
  background: var(--danger);
}

/* certifications */
.certs {
  display: flex;
  gap: 12px;
}
.cert {
  flex: 1;
  border: 1px solid var(--border);
  background: #fff;
  padding: 16px;
  text-align: center;
}
.cert--dim {
  opacity: 0.65;
}
.cert__icon {
  width: 44px;
  height: 44px;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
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
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.25;
}
.cert__state {
  font-size: 10px;
  color: var(--text-faint);
  margin-top: 4px;
}
.cert__state--done {
  color: var(--green);
}

/* badges */
.badges {
  display: flex;
  gap: 12px;
}
.badge {
  flex: 1;
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 8px;
  text-align: center;
}
.badge--dim {
  opacity: 0.5;
}
.badge__icon {
  font-size: 22px;
}
.badge__name {
  font-size: 10.5px;
  font-weight: 600;
  margin-top: 6px;
}

/* content acumulado */
.content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 12px;
}
.citem {
  background: #fff;
  border: 1px solid var(--border);
  border-left: 3px solid var(--green);
  padding: 16px;
}
.citem__icon {
  font-size: 22px;
}
.citem__name {
  font-size: 14px;
  font-weight: 600;
  margin-top: 8px;
}
.citem__meta {
  font-size: 11.5px;
  color: var(--text-soft);
  margin-top: 2px;
}

/* heatmap */
.heat {
  padding: 18px;
  display: flex;
  gap: 5px;
  align-items: flex-start;
}
.heat__col {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.heat__cell {
  width: 15px;
  height: 15px;
}
.heat__legend {
  margin-left: auto;
  align-self: flex-end;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: var(--text-faint);
}
.heat__key {
  width: 11px;
  height: 11px;
}

/* ===== settings ===== */
.setwrap {
  padding: 28px 32px;
  max-width: 780px;
}
.setwrap--wide {
  max-width: 1040px;
}

/* Account · form + role selector */
.cuenta {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}
.cuenta__main {
  flex: 1;
  min-width: 0;
}
.cuenta__side {
  width: 320px;
  flex: 0 0 auto;
}
.rolesearch {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--border-2);
  background: #fff;
  padding: 9px 12px;
  margin-bottom: 12px;
}
.rolesearch__icon {
  color: var(--text-faint);
  font-size: 14px;
}
.rolesearch__input {
  flex: 1;
  border: none;
  outline: none;
  background: none;
  font-size: 13px;
  font-family: var(--font-sans);
  color: var(--text);
}
.rolesearch__input::placeholder {
  color: var(--text-faint);
}
.rolelist {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rolelist__empty {
  font-size: 12.5px;
  color: var(--text-faint);
  padding: 6px 2px;
}
.opt {
  display: flex;
  gap: 12px;
  align-items: center;
  border: 1px solid var(--border);
  background: #fff;
  padding: 14px 15px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
}
.opt--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
}
.opt__box {
  width: 22px;
  height: 22px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex: 0 0 auto;
}
.opt--on .opt__box {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.opt__meta {
  flex: 1;
}
.opt__name {
  display: block;
  font-size: 14px;
  font-weight: 600;
}
.opt__sub {
  display: block;
  font-size: 11.5px;
  color: var(--text-faint);
}
.opt--on .opt__sub {
  color: #3a6b57;
}
.setsect__head {
  margin-bottom: 16px;
}
.setsect__title {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 600;
}
.setsect__title--danger {
  color: var(--danger);
}
.setsect__sub {
  font-size: 12.5px;
  color: var(--text-soft);
  margin-top: 3px;
  line-height: 1.4;
}
.divider {
  height: 1px;
  background: var(--border);
  margin: 26px 0;
}
.setfoot {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 18px;
}

/* forms */
.grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 16px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field--full {
  grid-column: 1 / -1;
}
.field__l {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-soft);
}
.input {
  width: 100%;
  border: 1px solid var(--border-2);
  background: #fff;
  padding: 10px 12px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: var(--text);
}
.input:focus {
  outline: none;
  border-color: var(--green);
}
.fhint {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 6px;
}
.avatarrow {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.avatarrow__pic {
  width: 60px;
  height: 60px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  flex: 0 0 auto;
}

/* row with toggle / action */
.rowtoggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 0;
}
.dz__t {
  font-size: 14px;
  font-weight: 600;
}
.dz__t--danger {
  color: var(--danger-deep);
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

/* sessions */
.sesion {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid var(--border-hair);
}
.sesion:first-of-type {
  border-top: none;
}
.sesion__disp {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}
.sesion__meta {
  font-size: 12px;
  color: var(--text-faint);
  margin-top: 2px;
}
.chip {
  font-family: var(--font-mono);
  font-size: 9px;
  padding: 2px 7px;
}
.chip--ok {
  background: var(--green-wash);
  color: var(--green);
}

/* plan / payments */
.mono-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.plan {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.plan__name {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  margin: 4px 0 2px;
}
.plan__meta {
  font-size: 12.5px;
  color: var(--text-soft);
}
.plan__actions {
  display: flex;
  gap: 10px;
  flex: 0 0 auto;
}
.pay {
  display: flex;
  align-items: center;
  gap: 14px;
}
.pay__brand {
  background: var(--ink);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 8px 12px;
  letter-spacing: 0.04em;
}
.pay__num {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.addcard {
  margin-top: 14px;
}
.fact {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-top: 1px solid var(--border-hair);
}
.fact:first-of-type {
  border-top: none;
}
.fact__main {
  flex: 1;
  min-width: 0;
}
.fact__concept {
  font-size: 14px;
  font-weight: 600;
}
.fact__imp {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.btn-sm {
  padding: 7px 14px;
  font-size: 12.5px;
}
.btn-danger {
  background: var(--danger);
  color: #fff;
  border: 1px solid var(--danger);
}
.btn-danger:hover {
  background: var(--danger-deep);
  border-color: var(--danger-deep);
}

/* ===== responsive ===== */
@media (max-width: 899px) {
  .home {
    flex-direction: column;
    overflow: auto;
  }
  .home__scroll {
    overflow: visible;
  }
  .body,
  .setwrap {
    padding: 18px 16px;
  }
  .idcard {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    padding: 20px;
  }
  .row {
    flex-direction: column;
  }
  .row__side {
    width: 100%;
  }
  .certs,
  .badges {
    flex-wrap: wrap;
  }
  .cert,
  .badge {
    min-width: 30%;
  }
  .content {
    grid-template-columns: 1fr 1fr;
  }
  .heat {
    overflow-x: auto;
  }
  .grid2 {
    grid-template-columns: 1fr;
  }
  .cuenta {
    flex-direction: column;
  }
  .cuenta__side {
    width: 100%;
  }
  .plan {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
  .fact {
    flex-wrap: wrap;
  }
}
</style>
