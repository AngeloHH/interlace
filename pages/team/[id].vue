<script setup lang="ts">
// 53 · Manage member (roles · permissions · account). Opens when tapping a
// member in the /team list. The member comes from the route :id.
const route = useRoute()
const { getById } = useTeam()
const member = computed(() => getById(String(route.params.id)))

const tab = ref<'profile' | 'manage'>('manage')

// roles: moved between assigned and available
const assignedRoles = ref(['SDR · Prospección', 'Ejecutivo de cierre'])
const availableRoles = ref(['Soporte / CS', 'Cobranza', 'Otro…'])
const removeRole = (r: string) => {
  assignedRoles.value = assignedRoles.value.filter((x) => x !== r)
  if (r !== 'Otro…') availableRoles.value.push(r)
}
const addRole = (r: string) => {
  if (r === 'Otro…') return
  availableRoles.value = availableRoles.value.filter((x) => x !== r)
  assignedRoles.value.push(r)
}

const permissions = reactive([
  { t: 'Ver reportes del equipo', d: 'Acceso a métricas de otros miembros', on: false },
  { t: 'Crear objeciones/scripts', d: 'Aportar contenido a la biblioteca', on: true },
  { t: 'Rol de entrenador', d: 'Aprobar respuestas y asignar práctica', on: false },
  { t: 'Acceso al panel del manager', d: 'Ver y administrar todo el equipo', on: false },
])

const accountActive = ref(true)
</script>

<template>
  <!-- header: AppTopBar with breadcrumb + avatar (lead) + tabs (actions) -->
  <AppTopBar
    :crumbs="[
      { label: '← Equipo', to: '/team' },
      { label: member.name },
      { label: tab === 'manage' ? 'Administrar' : 'Perfil' },
    ]"
    :title="member.name"
    :subtitle="`${member.email} · miembro desde ${member.since}`"
  >
    <template #lead>
      <div class="mhead__avatar">{{ member.initials }}</div>
    </template>
    <template #actions>
      <div class="mtabs">
        <button class="mtab" :class="{ 'mtab--on': tab === 'profile' }" @click="tab = 'profile'">Perfil</button>
        <button class="mtab" :class="{ 'mtab--on': tab === 'manage' }" @click="tab = 'manage'">Administrar</button>
      </div>
    </template>
  </AppTopBar>

  <!-- MANAGE -->
  <div v-if="tab === 'manage'" class="body">
    <div class="col">
      <div class="card block">
        <div class="block__head">
          <div class="block__title">Roles asignados</div>
          <span class="block__hint">Puede tener más de uno</span>
        </div>
        <div class="chips">
          <span v-for="r in assignedRoles" :key="r" class="rolechip">
            {{ r }} <button class="rolechip__x" @click="removeRole(r)">✕</button>
          </span>
          <span v-if="!assignedRoles.length" class="empty-inline">Sin roles asignados</span>
        </div>
        <div class="mono-s">Agregar rol</div>
        <div class="chips">
          <button v-for="r in availableRoles" :key="r" class="addchip" @click="addRole(r)">
            <AppIcon name="add" :size="14" />{{ r }}
          </button>
        </div>
        <div class="note">
          Cambiar de rol reajusta su ruta y las objeciones que entrena. El progreso actual
          se conserva.
        </div>
      </div>

      <div class="card block grow">
        <div class="block__title">Permisos</div>
        <div class="perms">
          <div v-for="p in permissions" :key="p.t" class="perm">
            <div>
              <div class="perm__t">{{ p.t }}</div>
              <div class="perm__d">{{ p.d }}</div>
            </div>
            <button class="switch" :class="{ 'switch--on': p.on }" @click="p.on = !p.on">
              <span class="switch__knob" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <aside class="side">
      <div class="card side__card">
        <div class="mono-s mono-s--tight">Squad / Equipo</div>
        <div class="select">Ventas B2B · Escuadrón A <span class="select__caret">▾</span></div>
      </div>
      <div class="card side__card">
        <div class="mono-s mono-s--tight">Estado de la cuenta</div>
        <div class="acct">
          <span class="acct__dot" :class="{ 'acct__dot--off': !accountActive }" />
          {{ accountActive ? 'Activa' : 'Suspendida' }}
        </div>
      </div>

      <div class="danger">
        <div class="danger__head">Zona delicada</div>
        <div class="danger__body">
          <div>
            <div class="danger__t">Suspender miembro</div>
            <div class="danger__d">Pierde acceso pero conserva su progreso y datos. Reversible.</div>
            <button class="btn-suspend" @click="accountActive = !accountActive">
              {{ accountActive ? 'Suspender acceso' : 'Reactivar acceso' }}
            </button>
          </div>
          <div class="danger__sep">
            <div class="danger__t danger__t--red">Borrar datos del miembro</div>
            <div class="danger__d">Elimina cuenta, progreso, notas y llamadas. Permanente e irreversible.</div>
            <button class="btn-delete">Borrar y eliminar datos</button>
          </div>
        </div>
      </div>
    </aside>
  </div>

  <!-- PROFILE -->
  <div v-else class="body">
    <div class="col">
      <div class="card block">
        <div class="block__title">Perfil de {{ member.name }}</div>
        <div class="perms">
          <div class="perm"><div class="perm__t">Correo</div><span class="perm__val">{{ member.email }}</span></div>
          <div class="perm"><div class="perm__t">Ruta</div><span class="perm__val">{{ member.route }}</span></div>
          <div class="perm"><div class="perm__t">Precisión</div><span class="perm__val">{{ member.precision }}</span></div>
          <div class="perm"><div class="perm__t">Racha</div><span class="perm__val">{{ member.streak ? member.streak + ' días' : '—' }}</span></div>
          <div class="perm"><div class="perm__t">Estado</div><span class="perm__val">{{ accountActive ? 'Activa' : 'Suspendida' }}</span></div>
          <div class="perm"><div class="perm__t">Miembro desde</div><span class="perm__val">{{ member.since }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mhead__avatar {
  width: 48px;
  height: 48px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  flex: 0 0 auto;
}
.mtabs {
  display: flex;
  gap: 16px;
  font-size: 13px;
}
.mtab {
  background: none;
  border: none;
  border-bottom: 2px solid var(--border-strong);
  color: var(--text-faint);
  padding: 12px 2px 15px;
  cursor: pointer;
  font-family: var(--font-sans);
}
.mtab--on {
  border-bottom-color: var(--green);
  color: var(--green);
  font-weight: 600;
}

.body {
  flex: 1;
  overflow: auto;
  padding: 26px 32px;
  display: flex;
  gap: 22px;
}
.col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.grow {
  flex: 1;
}
.block {
  padding: 20px;
}
.block__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.block__title {
  font-size: 15px;
  font-weight: 600;
}
.block__hint {
  font-size: 12px;
  color: var(--text-faint);
}
.mono-s {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 16px 0 8px;
}
.mono-s--tight {
  margin: 0 0 10px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.rolechip {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--green-wash);
  border: 1px solid var(--green);
  color: var(--green);
  font-size: 13px;
  font-weight: 600;
  padding: 8px 12px;
}
.rolechip__x {
  background: none;
  border: none;
  color: var(--green);
  cursor: pointer;
  padding: 0;
  font-size: 12px;
}
.addchip {
  border: 1px dashed var(--border-strong);
  background: none;
  color: var(--text-soft);
  font-size: 13px;
  padding: 8px 12px;
  cursor: pointer;
  font-family: var(--font-sans);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.addchip:hover {
  border-color: var(--green);
  color: var(--green);
}
.empty-inline {
  font-size: 12.5px;
  color: var(--text-faint);
}
.note {
  background: #f0f5f2;
  padding: 11px 13px;
  font-size: 11.5px;
  line-height: 1.5;
  color: #2e5647;
  margin-top: 14px;
}
.perms {
  margin-top: 6px;
}
.perm {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-hair);
}
.perm:last-child {
  border-bottom: none;
}
.perm__t {
  font-size: 13.5px;
  font-weight: 600;
}
.perm__d {
  font-size: 11.5px;
  color: var(--text-faint);
}
.perm__val {
  font-size: 13px;
  color: var(--text-soft);
}
.switch {
  width: 40px;
  height: 22px;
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
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: left 0.15s ease;
}
.switch--on .switch__knob {
  left: 20px;
}
.side {
  width: 320px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.side__card {
  padding: 18px;
}
.select {
  border: 1px solid var(--border-strong);
  padding: 11px 13px;
  font-size: 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.select__caret {
  color: var(--text-faint);
}
.acct {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.acct__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--green);
}
.acct__dot--off {
  background: var(--warn-strong);
}
.danger {
  background: #fff;
  border: 1px solid #e7c9c3;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.danger__head {
  background: var(--danger-wash);
  padding: 12px 18px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--danger-deep);
  border-bottom: 1px solid #e7c9c3;
}
.danger__body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.danger__t {
  font-size: 13.5px;
  font-weight: 600;
}
.danger__t--red {
  color: var(--danger-deep);
}
.danger__d {
  font-size: 11.5px;
  color: var(--text-soft);
  line-height: 1.5;
  margin: 3px 0 10px;
}
.danger__sep {
  border-top: 1px solid var(--border-hair);
  padding-top: 14px;
}
.btn-suspend {
  width: 100%;
  border: 1px solid var(--warn);
  background: none;
  color: var(--warn);
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  padding: 10px;
  cursor: pointer;
  font-family: var(--font-sans);
}
.btn-delete {
  width: 100%;
  background: var(--danger);
  color: #fff;
  border: none;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  padding: 10px;
  cursor: pointer;
  font-family: var(--font-sans);
}

@media (max-width: 899px) {
  .mtabs {
    width: 100%;
  }
  .body {
    flex-direction: column;
    padding: 18px 16px;
  }
  .side {
    width: 100%;
  }
}
</style>
