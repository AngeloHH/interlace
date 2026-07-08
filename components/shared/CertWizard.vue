<script setup lang="ts">
// New certification wizard (#60). Reusable: /certifications and the /route subtab.
// 4-step wizard; the rail shows a live preview.
const pasos = ['Básicos', 'Requisitos', 'Vigencia', 'Revisar']
const paso = ref(2) // start on "Requisitos", like design #60

// --- step 1 · basics ---
const nombre = ref('Cierre consultivo')
const niveles = ['Inicial', 'Intermedia', 'Avanzada']
const nivel = ref('Avanzada')

// --- step 2 · requirements ---
const requisitos = reactive([
  { t: 'Completar una ruta', d: 'Ruta: Cierre para SDRs · Q3', on: true },
  { t: 'Examen final', d: 'Puntaje mínimo: 80%', on: true },
  { t: 'Roleplay aprobado', d: 'Simulación evaluada por IA', on: false },
  { t: 'Aprobación del manager', d: 'Revisión manual antes de emitir', on: false },
])
const reqCount = computed(() => requisitos.filter((r) => r.on).length)

// --- step 3 · validity ---
const vigencias = ['6 meses', '1 año', 'Sin caducidad']
const vigencia = ref('1 año')
const bloqueaLlamadas = ref(false)

const kickers: Record<number, string> = {
  1: 'Paso 1 · datos básicos',
  2: 'Paso 2 · requisitos para certificar',
  3: 'Paso 3 · vigencia y reglas',
  4: 'Paso 4 · revisar y publicar',
}

const atras = () => paso.value > 1 && paso.value--
const siguiente = () => (paso.value < 4 ? paso.value++ : publicar())
const publicar = () => navigateTo('/')
</script>

<template>
  <div class="cert">
    <!-- main column -->
    <div class="cert__main">
      <!-- wizard -->
      <div class="wizard">
        <template v-for="(p, i) in pasos" :key="p">
          <button class="step" :class="{ 'step--on': i + 1 <= paso }" @click="paso = i + 1">
            <span class="step__dot">
              <template v-if="i + 1 < paso">✓</template>
              <template v-else>{{ i + 1 }}</template>
            </span>
            <span class="step__label">{{ p }}</span>
          </button>
          <span v-if="i < pasos.length - 1" class="step__line" :class="{ 'step__line--on': i + 1 < paso }" />
        </template>
      </div>

      <div class="kicker">{{ kickers[paso] }}</div>

      <div class="panel">
        <!-- STEP 1 -->
        <div v-if="paso === 1" class="fields">
          <label class="field">
            <span class="field__label">Nombre de la certificación</span>
            <input v-model="nombre" class="input" type="text" placeholder="p. ej. Cierre consultivo" />
          </label>
          <div class="field">
            <span class="field__label">Nivel</span>
            <div class="chips">
              <button v-for="n in niveles" :key="n" class="chipbtn" :class="{ 'chipbtn--on': nivel === n }" @click="nivel = n">{{ n }}</button>
            </div>
          </div>
        </div>

        <!-- STEP 2 · requirements -->
        <div v-else-if="paso === 2" class="reqs">
          <button v-for="r in requisitos" :key="r.t" class="req" :class="{ 'req--on': r.on }" @click="r.on = !r.on">
            <span class="req__box">{{ r.on ? '✓' : '' }}</span>
            <span class="req__meta">
              <span class="req__title">{{ r.t }}</span>
              <span class="req__desc">{{ r.d }}</span>
            </span>
          </button>
        </div>

        <!-- STEP 3 · validity -->
        <div v-else-if="paso === 3" class="fields">
          <div class="field">
            <span class="field__label">Vigencia</span>
            <div class="chips">
              <button v-for="v in vigencias" :key="v" class="chipbtn" :class="{ 'chipbtn--on': vigencia === v }" @click="vigencia = v">{{ v }}</button>
            </div>
          </div>
          <button class="toggle" :class="{ 'toggle--on': bloqueaLlamadas }" @click="bloqueaLlamadas = !bloqueaLlamadas">
            <span class="toggle__box">{{ bloqueaLlamadas ? '✓' : '' }}</span>
            <span class="req__meta">
              <span class="req__title">Requisito para llamar</span>
              <span class="req__desc">Bloquea las llamadas reales hasta aprobar la certificación</span>
            </span>
          </button>
        </div>

        <!-- STEP 4 · review -->
        <div v-else class="review">
          <div class="review__row"><span>Nombre</span><b>{{ nombre }}</b></div>
          <div class="review__row"><span>Nivel</span><b>{{ nivel }}</b></div>
          <div class="review__row"><span>Requisitos</span><b>{{ reqCount }} definidos</b></div>
          <div class="review__row"><span>Vigencia</span><b>{{ vigencia }}</b></div>
          <div class="review__row"><span>Requisito para llamar</span><b>{{ bloqueaLlamadas ? 'Sí' : 'No' }}</b></div>
        </div>
      </div>

      <div class="nav">
        <button class="btn btn-ghost" :disabled="paso === 1" @click="atras">← Atrás</button>
        <button class="btn btn-dark" @click="siguiente">
          {{ paso < 4 ? 'Siguiente →' : 'Crear y publicar' }}
        </button>
      </div>
    </div>

    <!-- rail: vista previa -->
    <aside class="cert__rail">
      <div class="preview">
        <div class="preview__kicker">Vista previa</div>
        <div class="preview__head">
          <div class="preview__icon"><AppIcon name="workspace_premium" :size="22" /></div>
          <div>
            <div class="preview__name">{{ nombre || 'Sin nombre' }}</div>
            <div class="preview__level">{{ nivel }}</div>
          </div>
        </div>
        <div class="preview__meta">
          {{ reqCount }} {{ reqCount === 1 ? 'requisito definido' : 'requisitos definidos' }} ·
          vigencia {{ paso >= 3 ? vigencia.toLowerCase() : 'por definir en el paso 3' }}.
        </div>
      </div>
      <div class="note">
        Una certificación con "requisito para llamar" bloquea las llamadas reales hasta
        aprobarla — úsalo con cuidado.
      </div>
    </aside>
  </div>
</template>

<style scoped>
/* page layout */
.cert {
  flex: 1;
  overflow: auto;
  padding: 26px 28px;
  display: flex;
  gap: 22px;
}
.cert__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* wizard */
.wizard {
  display: flex;
  align-items: center;
  margin-bottom: 22px;
}
.step {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
  padding: 0;
}
.step__dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e0e5e1;
  color: var(--text-faint);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex: 0 0 auto;
}
.step--on .step__dot {
  background: var(--green);
  color: #fff;
}
.step__label {
  font-size: 12.5px;
  color: var(--text-faint);
  white-space: nowrap;
}
.step--on .step__label {
  color: var(--text);
  font-weight: 600;
}
.step__line {
  flex: 1;
  height: 2px;
  background: #e0e5e1;
  margin: 0 10px;
}
.step__line--on {
  background: var(--green);
}

.kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 12px;
}

.panel {
  flex: 1;
}

/* requisitos / toggles */
.reqs,
.fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.req,
.toggle {
  background: #fff;
  border: 1px solid var(--border);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-sans);
  width: 100%;
}
.req--on,
.toggle--on {
  border-color: var(--green);
}
.req__box,
.toggle__box {
  width: 22px;
  height: 22px;
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex: 0 0 auto;
}
.req--on .req__box,
.toggle--on .toggle__box {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.req__meta {
  flex: 1;
}
.req__title {
  display: block;
  font-size: 13.5px;
  font-weight: 600;
}
.req__desc {
  display: block;
  font-size: 11px;
  color: var(--text-faint);
}

/* campos */
.field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.field__label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.input {
  border: 1px solid var(--border-strong);
  padding: 12px 13px;
  font-size: 14px;
  font-family: var(--font-sans);
  background: #fff;
  color: var(--text);
  border-radius: 0;
}
.input:focus {
  outline: none;
  border-color: var(--green);
}
.chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.chipbtn {
  border: 1px solid var(--border-strong);
  background: #fff;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--text);
}
.chipbtn--on {
  border: 2px solid var(--green);
  background: var(--green-wash);
  color: var(--green);
}

/* revisar */
.review {
  background: #fff;
  border: 1px solid var(--border);
}
.review__row {
  display: flex;
  justify-content: space-between;
  padding: 14px 18px;
  border-top: 1px solid var(--border-hair);
  font-size: 13.5px;
}
.review__row:first-child {
  border-top: none;
}
.review__row span {
  color: var(--text-soft);
}

/* navigation */
.nav {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}
.btn:disabled {
  opacity: 0.4;
  cursor: default;
}

/* rail */
.cert__rail {
  width: 300px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.preview {
  background: var(--ink);
  color: #fff;
  padding: 18px;
}
.preview__kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--green-sage);
}
.preview__head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}
.preview__icon {
  width: 40px;
  height: 40px;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex: 0 0 auto;
}
.preview__name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
}
.preview__level {
  font-size: 11px;
  color: var(--text-on-dark);
}
.preview__meta {
  font-size: 11.5px;
  color: var(--text-on-dark);
  line-height: 1.5;
  margin-top: 12px;
}
.note {
  background: #f0f5f2;
  padding: 14px 16px;
  font-size: 12px;
  line-height: 1.6;
  color: #2e5647;
}

/* ===== responsive ===== */
@media (max-width: 899px) {
  .cert {
    flex-direction: column;
    padding: 18px 16px;
  }
  .wizard {
    overflow-x: auto;
    gap: 4px;
  }
  .step__label {
    display: none; /* on mobile only the circles + lines */
  }
  .step__line {
    min-width: 20px;
  }
  .cert__rail {
    width: 100%;
  }
}
</style>
