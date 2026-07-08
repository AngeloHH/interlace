<script setup lang="ts">
// 14 · Connected networks + 15 · Add a network (state kept within the same page).
const networks = [
  { ini: 'in', name: 'LinkedIn', sub: 'Tu Marca · empresa', status: 'Todo bien', tone: 'ok' },
  { ini: 'ig', name: 'Instagram', sub: '@tumarca', status: '3 errores', tone: 'bad' },
  { ini: 'f', name: 'Facebook', sub: 'Tu Marca', status: '1 aviso', tone: 'warn' },
  { ini: 'wa', name: 'WhatsApp Business', sub: '+52 55 ···· 1180', status: '2 sin resp.', tone: 'warn' },
]
const chipFor = (t: string) => (t === 'ok' ? 'chip-ok' : t === 'warn' ? 'chip-warn' : 'chip-risk')

// 16 · Errors & suggestions (right panel of the list)
const issues16 = [
  { thumb: 'foto perfil', sev: 'Crítico', tone: 'bad', t: 'Foto de perfil borrosa', d: 'Resolución 120×120. Sube una imagen de mínimo 400×400 px.', cta: 'Corregir →' },
  { thumb: 'bio', sev: 'Crítico', tone: 'bad', t: 'Enlace roto en la bio', d: 'Tu sitio devuelve error 404. Actualiza el enlace.', cta: 'Corregir →' },
  { thumb: 'post', sev: 'Aviso', tone: 'warn', t: 'Publicaciones sin CTA', d: '3 posts sin llamada a la acción. Cierra con "¿Agendamos?".', cta: 'Corregir →' },
  { thumb: 'dm', sev: 'Crítico', tone: 'bad', t: 'Mensaje sin responder (3 días)', d: 'Un cliente pregunta por precios. Responde para no perder la venta.', cta: 'Responder →' },
]

const permissions = [
  'Leer publicaciones y comentarios',
  'Responder mensajes directos',
  'Ver métricas de alcance',
]
const others = [
  { ini: 'f', name: 'Facebook' },
  { ini: 'X', name: 'X' },
  { ini: 'tk', name: 'TikTok' },
  { ini: 'yt', name: 'YouTube' },
]

// null = list (#14); object = "add a network" view (#15)
const connecting = ref<null | { name: string; ini: string; user: string }>(null)
const open = (net?: { name: string; ini: string; user: string }) => {
  connecting.value = net ?? { name: 'Instagram Business', ini: 'ig', user: '@tumarca' }
}
const close = () => (connecting.value = null)
</script>

<template>
  <AppTopBar eyebrow="Canales" :title="connecting ? `Conectar ${connecting.name}` : 'Redes conectadas'">
    <template #actions>
      <button v-if="!connecting" class="btn btn-primary" @click="open()"><AppIcon name="add" :size="16" />Conectar nueva red</button>
    </template>
  </AppTopBar>

  <div class="body">
    <!-- ===== LIST (#14) ===== -->
    <template v-if="!connecting">
      <div class="main">
        <div class="health">
          <div class="health__score">
            <div class="health__n">78</div>
            <div class="health__max">/ 100</div>
          </div>
          <div class="health__info">
            <div class="health__k">Salud de marca</div>
            <div class="health__meta">4 redes conectadas · <span class="health__warn">6 errores por revisar</span></div>
          </div>
        </div>

        <div class="mono-h">Activas</div>
        <div class="nets">
          <button v-for="n in networks" :key="n.name" class="net" @click="open({ name: n.name, ini: n.ini, user: n.sub })">
            <div class="net__logo">{{ n.ini }}</div>
            <div class="net__meta">
              <div class="net__name">{{ n.name }}</div>
              <div class="net__sub">{{ n.sub }}</div>
            </div>
            <span class="chip" :class="chipFor(n.tone)">{{ n.status }}</span>
          </button>
        </div>
      </div>

      <!-- Errors & suggestions (#16) on the right -->
      <aside class="errside">
        <div class="mono-h mono-h--flush">Errores y sugerencias</div>
        <div class="errsum">
          <div class="errsum__n">12</div>
          <div class="errsum__t">errores detectados · 5 críticos</div>
        </div>
        <button class="fixall">Corregir todo (12)</button>
        <div v-for="e in issues16" :key="e.t" class="ecard">
          <div class="ecard__thumb">{{ e.thumb }}</div>
          <div class="ecard__body">
            <span class="chip" :class="chipFor(e.tone)">{{ e.sev }}</span>
            <div class="ecard__t">{{ e.t }}</div>
            <div class="ecard__d">{{ e.d }} <span class="ecard__cta">{{ e.cta }}</span></div>
          </div>
        </div>
        <div class="railnote">
          Corregir estos errores mejora tu <b>Salud de marca</b> de 78 a un estimado de 90.
        </div>
      </aside>
    </template>

    <!-- ===== ADD A NETWORK (#15) ===== -->
    <template v-else>
      <div class="addmain">
        <button class="backlink" @click="close">← Canales</button>
        <div class="connect">
          <div class="connect__logo">{{ connecting.ini }}</div>
          <div>
            <div class="connect__name">{{ connecting.name }}</div>
            <div class="connect__sub">Cuenta profesional o de creador</div>
          </div>
        </div>

        <div class="mono-h">Usuario</div>
        <div class="userfield">{{ connecting.user }}<span class="userfield__ok">✓</span></div>

        <div class="mono-h">Permisos solicitados</div>
        <div v-for="p in permissions" :key="p" class="perm">
          <span class="perm__ok">✓</span><span>{{ p }}</span>
        </div>

        <div class="note">
          Nunca publicamos sin tu permiso. Puedes revocar el acceso cuando quieras desde Canales.
        </div>

        <div class="actions">
          <button class="btn btn-ghost" @click="close">Cancelar</button>
          <button class="btn btn-primary" @click="close">Autorizar acceso</button>
        </div>
      </div>

      <aside class="addside">
        <div class="mono-h">Otras disponibles</div>
        <div class="others">
          <button v-for="o in others" :key="o.name" class="other" @click="open({ name: o.name, ini: o.ini, user: '@tumarca' })">
            <div class="otra__logo">{{ o.ini }}</div>
            <div class="otra__name">{{ o.name }}</div>
          </button>
        </div>
      </aside>
    </template>
  </div>
</template>

<style scoped>
.body {
  flex: 1;
  overflow: auto;
  padding: 32px;
  display: flex;
  gap: 28px;
}
.main {
  flex: 1;
  min-width: 0;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin: 26px 0 12px;
}

/* brand health */
.health {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.health__score {
  text-align: center;
  flex: 0 0 auto;
}
.health__n {
  font-family: var(--font-serif);
  font-size: 44px;
  font-weight: 600;
  line-height: 1;
}
.health__max {
  font-size: 10px;
  opacity: 0.7;
  margin-top: 2px;
}
.health__k {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.7;
}
.health__meta {
  font-size: 15px;
  margin-top: 4px;
}
.health__warn {
  color: #f0a9a0;
}

/* active networks (clickable) */
.nets {
  display: flex;
  flex-direction: column;
}
.net {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 4px;
  border-top: 1px solid var(--border-hair);
  background: none;
  border-left: none;
  border-right: none;
  border-bottom: none;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  width: 100%;
}
.net:hover {
  background: var(--paper-2);
}
.net__logo {
  width: 44px;
  height: 44px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 600;
  flex: 0 0 auto;
}
.net__meta {
  flex: 1;
  min-width: 0;
}
.net__name {
  font-size: 14px;
  font-weight: 600;
}
.net__sub {
  font-size: 11px;
  color: var(--text-faint);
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
  margin-bottom: 12px;
}
.todo {
  display: flex;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid var(--border-hair);
}
.todo__ico--bad {
  color: var(--danger);
}
.todo__ico--warn {
  color: var(--warn);
}
.todo__t {
  font-size: 12.5px;
  color: #3a433e;
}
.railnote {
  background: #f0f5f2;
  padding: 18px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #2e5647;
}

/* ===== errors & suggestions (#16) · right panel ===== */
.errside {
  width: 360px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mono-h--flush {
  margin: 0;
}
.errsum {
  background: linear-gradient(120deg, var(--ink), var(--green-deep));
  color: #fff;
  padding: 20px;
  text-align: center;
}
.errsum__n {
  font-family: var(--font-serif);
  font-size: 48px;
  font-weight: 600;
  line-height: 1;
  color: #f0a9a0;
}
.errsum__t {
  font-size: 12px;
  opacity: 0.85;
  margin-top: 6px;
}
.fixall {
  background: var(--green);
  color: #fff;
  text-align: center;
  font-weight: 600;
  font-size: 15px;
  padding: 15px;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
}
.ecard {
  display: flex;
  gap: 14px;
  border: 1px solid var(--border);
  background: #fff;
  padding: 16px;
}
.ecard__thumb {
  width: 56px;
  height: 56px;
  flex: 0 0 auto;
  background: repeating-linear-gradient(45deg, #edeeea, #edeeea 5px, #f6f7f4 5px, #f6f7f4 10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 8px;
  color: #a2aaa5;
  text-align: center;
}
.ecard__body {
  flex: 1;
  min-width: 0;
}
.ecard__t {
  font-size: 14px;
  font-weight: 600;
  margin-top: 7px;
}
.ecard__d {
  font-size: 12px;
  color: var(--text-soft);
  line-height: 1.5;
  margin-top: 4px;
}
.ecard__cta {
  color: var(--green);
  font-weight: 600;
  white-space: nowrap;
}

/* ===== add a network (#15) ===== */
.addmain {
  flex: 1;
  max-width: 640px;
}
.backlink {
  background: none;
  border: none;
  color: var(--text-soft);
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font-sans);
  padding: 0;
  margin-bottom: 18px;
}
.connect {
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid var(--border);
  background: #fff;
  padding: 18px 20px;
}
.connect__logo {
  width: 52px;
  height: 52px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  flex: 0 0 auto;
}
.connect__name {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
}
.connect__sub {
  font-size: 12.5px;
  color: var(--text-soft);
}
.userfield {
  border: 1px solid var(--border-strong);
  padding: 15px 16px;
  font-size: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.userfield__ok {
  color: var(--green);
}
.perm {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 13px;
}
.perm__ok {
  width: 22px;
  height: 22px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex: 0 0 auto;
}
.perm span:last-child {
  font-size: 14px;
}
.note {
  margin-top: 22px;
  background: #f0f5f2;
  padding: 14px 16px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #2e5647;
}
.actions {
  display: flex;
  gap: 14px;
  margin-top: 26px;
}
.actions .btn {
  padding: 15px 30px;
  font-size: 15px;
}

.addside {
  width: 280px;
  flex: 0 0 auto;
}
.others {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.other {
  border: 1px solid var(--border);
  background: #fff;
  padding: 16px;
  text-align: center;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.other:hover {
  border-color: var(--green);
}
.otra__logo {
  width: 40px;
  height: 40px;
  margin: 0 auto 8px;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
}
.otra__name {
  font-size: 12px;
}

/* responsive */
@media (max-width: 899px) {
  .body {
    flex-direction: column;
    padding: 18px 16px;
    gap: 18px;
  }
  .health {
    padding: 20px;
  }
  .rail,
  .errside,
  .addside,
  .addmain {
    width: 100%;
    max-width: none;
  }
}
</style>
