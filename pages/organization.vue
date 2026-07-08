<script setup lang="ts">
// 63 · Manager Panel · Organization settings.
// Sidebar tab WITH subtabs: opens a white panel (subnav).
//   · Desktop (≥900px): the subnav is a white lateral column.
//   · Mobile (<900px): the subnav becomes a horizontal tab bar (scroll).
const subtabs = [
  'General',
  'Integraciones',
  'Miembros y roles',
  'Seguridad / SSO',
  'Marca',
  'Notificaciones',
  'Datos y privacidad',
]
const active = ref('General')

// Note: Material Symbols has no brand logos; we use generic per-category icons.
const integrations = [
  { ico: 'cloud', name: 'Salesforce', status: 'Conectado', action: 'Config.' },
  { ico: 'call', name: 'Aircall', status: 'Conectado', action: 'Config.' },
  { ico: 'forum', name: 'Slack', status: 'Disponible', action: 'Conectar' },
  { ico: 'calendar_month', name: 'Google Calendar', status: 'Disponible', action: 'Conectar' },
  { ico: 'graphic_eq', name: 'Gong', status: 'Disponible', action: 'Conectar' },
  { ico: 'code', name: 'API / Webhooks', status: 'Para desarrolladores', action: 'Claves' },
]

const security = reactive([
  { t: 'SSO (Okta)', d: 'Activo', on: true },
  { t: 'Alta/baja automática', d: 'SCIM', on: false },
])
</script>

<template>
  <AppTopBar eyebrow="Nortech S.A." title="Configuración de la organización">
    <template #actions>
      <button class="btn btn-primary">Guardar cambios</button>
    </template>
  </AppTopBar>

  <div class="org">
    <AppSubnav v-model="active" :items="subtabs" />

    <!-- subsection content -->
    <div class="content">
      <!-- GENERAL -->
      <template v-if="active === 'General'">
        <div class="content__col">
          <section>
            <div class="mono-h">Datos de la organización</div>
            <div class="orgrow card">
              <div class="orgrow__logo">N</div>
              <div class="orgrow__fields">
                <label class="field field--grow">
                  <span class="field__label">Nombre</span>
                  <input class="input" value="Nortech S.A." />
                </label>
                <label class="field field--sector">
                  <span class="field__label">Sector</span>
                  <div class="select">Ventas B2B <span class="select__caret">▾</span></div>
                </label>
              </div>
            </div>
            <div class="trio">
              <div class="minicard"><div class="minicard__k">Idioma</div><div class="minicard__v">Español (LatAm)</div></div>
              <div class="minicard"><div class="minicard__k">Zona horaria</div><div class="minicard__v">GMT−6 · CDMX</div></div>
              <div class="minicard"><div class="minicard__k">Semana de meta</div><div class="minicard__v">Lun – Vie</div></div>
            </div>
          </section>

          <section class="grow">
            <div class="section-head">
              <span class="mono-h">Integraciones</span>
              <button class="link" @click="active = 'Integraciones'">Ver todas →</button>
            </div>
            <div class="integrations">
              <div v-for="ig in integrations.slice(0, 4)" :key="ig.name" class="intg">
                <div class="intg__logo"><AppIcon :name="ig.ico" :size="20" /></div>
                <div class="intg__meta">
                  <div class="intg__name">{{ ig.name }}</div>
                  <div class="intg__state" :class="{ 'intg__state--on': ig.status === 'Conectado' }">
                    <span v-if="ig.status === 'Conectado'">● </span>{{ ig.status }}
                  </div>
                </div>
                <span class="intg__action">{{ ig.action }}</span>
              </div>
            </div>
          </section>
        </div>

        <!-- rail -->
        <aside class="rail">
          <div class="card rail__card">
            <div class="rail__k">Seguridad</div>
            <div v-for="s in security" :key="s.t" class="switchrow">
              <div>
                <div class="switchrow__t">{{ s.t }}</div>
                <div class="switchrow__d" :class="{ 'switchrow__d--on': s.on }">{{ s.d }}</div>
              </div>
              <button class="switch" :class="{ 'switch--on': s.on }" @click="s.on = !s.on">
                <span class="switch__knob" />
              </button>
            </div>
          </div>
          <div class="card rail__card">
            <div class="rail__k">Datos y privacidad</div>
            <div class="rail__line"><span class="rail__ico"><AppIcon name="download" :size="16" /></span>Exportar datos de la organización</div>
            <div class="rail__line rail__line--last"><span class="rail__ico rail__ico--muted"><AppIcon name="schedule" :size="16" /></span>Retención de grabaciones · 12 meses</div>
          </div>
          <div class="plan">
            <div class="plan__k">Plan Empresa</div>
            <div class="plan__t">SSO, SCIM y API están disponibles en tu plan. ¿Necesitas más? Habla con tu equipo dedicado.</div>
          </div>
        </aside>
      </template>

      <!-- INTEGRATIONS -->
      <template v-else-if="active === 'Integraciones'">
        <div class="content__col grow">
          <div class="mono-h">Todas las integraciones</div>
          <div class="integrations integrations--full">
            <div v-for="ig in integrations" :key="ig.name" class="intg">
              <div class="intg__logo"><AppIcon :name="ig.ico" :size="20" /></div>
              <div class="intg__meta">
                <div class="intg__name">{{ ig.name }}</div>
                <div class="intg__state" :class="{ 'intg__state--on': ig.status === 'Conectado' }">
                  <span v-if="ig.status === 'Conectado'">● </span>{{ ig.status }}
                </div>
              </div>
              <span class="intg__action">{{ ig.action }}</span>
            </div>
          </div>
        </div>
      </template>

      <!-- SEGURIDAD / SSO -->
      <template v-else-if="active === 'Seguridad / SSO'">
        <div class="content__col grow">
          <div class="mono-h">Autenticación y aprovisionamiento</div>
          <div class="card seclist">
            <div v-for="s in security" :key="s.t" class="switchrow switchrow--pad">
              <div>
                <div class="switchrow__t">{{ s.t }}</div>
                <div class="switchrow__d" :class="{ 'switchrow__d--on': s.on }">{{ s.d }}</div>
              </div>
              <button class="switch" :class="{ 'switch--on': s.on }" @click="s.on = !s.on">
                <span class="switch__knob" />
              </button>
            </div>
          </div>
          <div class="plan plan--wide">
            <div class="plan__k">Plan Empresa</div>
            <div class="plan__t">SSO, SCIM y API están disponibles en tu plan. ¿Necesitas más? Habla con tu equipo dedicado.</div>
          </div>
        </div>
      </template>

      <!-- remaining subsections (clean placeholder) -->
      <template v-else>
        <div class="content__col grow">
          <div class="mono-h">{{ active }}</div>
          <div class="empty">
            <div class="empty__icon"><AppIcon name="inbox" :size="26" /></div>
            <div class="empty__title">{{ active }}</div>
            <div class="empty__text">
              Esta subsección aún no tiene contenido en el prototipo. La navegación entre
              subtabs ya funciona — selecciona otra a la izquierda.
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.org {
  flex: 1;
  overflow: hidden;
  display: flex;
}

/* ===== content ===== */
.content {
  flex: 1;
  overflow: auto;
  padding: 24px 28px;
  display: flex;
  gap: 22px;
}
.content__col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.grow {
  flex: 1;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 12px;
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
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
}

/* organization data */
.orgrow {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 16px 18px;
}
.orgrow__logo {
  width: 52px;
  height: 52px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 22px;
  flex: 0 0 auto;
}
.orgrow__fields {
  flex: 1;
  display: flex;
  gap: 12px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.field--grow {
  flex: 1;
}
.field--sector {
  width: 150px;
}
.field__label {
  font-size: 10.5px;
  color: var(--text-faint);
  text-transform: uppercase;
}
.input,
.select {
  border: 1px solid var(--border-strong);
  padding: 9px 12px;
  font-size: 13.5px;
  font-family: var(--font-sans);
  background: #fff;
  color: var(--text);
  border-radius: 0;
}
.input:focus {
  outline: none;
  border-color: var(--green);
}
.select {
  display: flex;
  justify-content: space-between;
}
.select__caret {
  color: var(--text-faint);
}
.trio {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
.minicard {
  flex: 1;
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 16px;
}
.minicard__k {
  font-size: 10.5px;
  color: var(--text-faint);
  margin-bottom: 4px;
  text-transform: uppercase;
}
.minicard__v {
  font-size: 13.5px;
  font-weight: 600;
}

/* integrations */
.integrations {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  align-content: start;
}
.integrations--full {
  grid-template-columns: 1fr 1fr 1fr;
}
.intg {
  background: #fff;
  border: 1px solid var(--border);
  padding: 13px 15px;
  display: flex;
  align-items: center;
  gap: 11px;
}
.intg__logo {
  width: 32px;
  height: 32px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex: 0 0 auto;
}
.intg__meta {
  flex: 1;
  min-width: 0;
}
.intg__name {
  font-size: 13px;
  font-weight: 600;
}
.intg__state {
  font-size: 10.5px;
  color: var(--text-faint);
}
.intg__state--on {
  color: var(--green);
}
.intg__action {
  font-size: 11.5px;
  color: var(--green);
  font-weight: 600;
}

/* rail */
.rail {
  width: 280px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rail__card {
  padding: 16px;
}
.rail__k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 10px;
}
.rail__line {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12.5px;
  padding: 6px 0;
  border-bottom: 1px solid var(--border-hair);
}
.rail__line--last {
  border-bottom: none;
}
.rail__ico {
  color: var(--green);
}
.rail__ico--muted {
  color: var(--text-soft);
}

/* switch toggle */
.switchrow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-hair);
}
.switchrow:last-child {
  border-bottom: none;
}
.switchrow--pad {
  padding: 14px 18px;
}
.switchrow__t {
  font-size: 12.5px;
  font-weight: 600;
}
.switchrow__d {
  font-size: 10.5px;
  color: var(--text-faint);
}
.switchrow__d--on {
  color: var(--green);
}
.switch {
  width: 34px;
  height: 19px;
  background: #e0e5e1;
  border-radius: 20px;
  position: relative;
  flex: 0 0 auto;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: background 0.15s ease;
}
.switch--on {
  background: var(--green);
}
.switch__knob {
  width: 15px;
  height: 15px;
  background: #fff;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: left 0.15s ease;
}
.switch--on .switch__knob {
  left: 17px;
}
.seclist {
  padding: 0;
}

/* enterprise plan */
.plan {
  background: var(--ink);
  color: #fff;
  padding: 16px;
}
.plan--wide {
  max-width: 520px;
}
.plan__k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.plan__t {
  font-size: 12.5px;
  line-height: 1.5;
  margin-top: 6px;
  color: var(--text-on-dark);
}

/* placeholder */
.empty {
  border: 1px dashed var(--border-strong);
  background: #fff;
  padding: 48px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.empty__icon {
  width: 52px;
  height: 52px;
  border: 2px dashed var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #b8bfb9;
}
.empty__title {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 600;
  margin-top: 16px;
}
.empty__text {
  font-size: 13px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 6px;
  max-width: 340px;
}

/* ===== responsive: the lateral panel changes shape ===== */
@media (max-width: 899px) {
  .org {
    flex-direction: column;
    overflow: auto;
  }
  .content {
    flex-direction: column;
    padding: 18px 16px;
  }
  .rail {
    width: 100%;
  }
  .orgrow__fields {
    flex-direction: column;
  }
  .field--sector {
    width: 100%;
  }
  .trio {
    flex-direction: column;
  }
  .integrations,
  .integrations--full {
    grid-template-columns: 1fr;
  }
}
</style>
