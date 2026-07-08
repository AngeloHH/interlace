<script setup lang="ts">
// 07 · Match objection to technique. Select an objection, then its technique.
const objections = [
  { id: 'caro', text: '"Está muy caro"' },
  { id: 'momento', text: '"No es el momento"' },
  { id: 'otra', text: '"Ya uso otra herramienta"' },
]
const techniques = [
  { id: 'valor', text: 'Reencuadre de valor' },
  { id: 'dif', text: 'Diferenciación / migración' },
  { id: 'urgencia', text: 'Crear urgencia' },
]
const correct: Record<string, string> = { caro: 'valor', momento: 'urgencia', otra: 'dif' }

const pairs = reactive<Record<string, string>>({}) // objId -> tecId
const selObj = ref<string | null>(null)
const checked = ref(false)

const pairCount = computed(() => Object.keys(pairs).length)
const allCorrect = computed(
  () => pairCount.value === 3 && objections.every((o) => pairs[o.id] === correct[o.id]),
)
const techUsedBy = (tecId: string) =>
  Object.keys(pairs).find((o) => pairs[o] === tecId) || null

const chooseObj = (id: string) => {
  if (checked.value && allCorrect.value) return
  checked.value = false
  selObj.value = selObj.value === id ? null : id
}
const chooseTech = (id: string) => {
  if (checked.value && allCorrect.value) return
  checked.value = false
  if (!selObj.value) return
  for (const o in pairs) if (pairs[o] === id) delete pairs[o] // technique is unique
  pairs[selObj.value] = id
  selObj.value = null
}

// state class for an objection / technique
const objClass = (id: string) => {
  if (checked.value && pairs[id]) return pairs[id] === correct[id] ? 'ok' : 'bad'
  if (selObj.value === id) return 'sel'
  if (pairs[id]) return 'matched'
  return ''
}
const tecClass = (id: string) => {
  const o = techUsedBy(id)
  if (checked.value && o) return pairs[o] === correct[o] ? 'ok' : 'bad'
  if (o) return 'matched'
  return ''
}

const comprobar = () => {
  if (pairCount.value < 3) return
  if (!checked.value) checked.value = true
  else if (allCorrect.value) navigateTo('/result?next=/route')
}
</script>

<template>
  <div class="ej">
    <div class="card">
      <header class="bar">
        <button class="bar__close" aria-label="Cerrar" @click="navigateTo('/route')">✕</button>
        <div class="bar__progress"><div class="bar__fill" style="width: 70%" /></div>
        <span class="bar__count">4/5</span>
      </header>

      <div class="content">
        <div class="inner">
          <h2 class="title">Une objeción con técnica</h2>
          <p class="sub">Selecciona una objeción y luego su técnica. {{ pairCount }} de 3 emparejadas.</p>

          <div class="cols">
            <div class="col">
              <div class="mono-h">Objeción</div>
              <button
                v-for="o in objections"
                :key="o.id"
                class="item"
                :class="objClass(o.id)"
                @click="chooseObj(o.id)"
              >
                <span>{{ o.text }}</span>
                <span v-if="objClass(o.id) === 'ok' || objClass(o.id) === 'matched'" class="item__mk">✓</span>
                <span v-else-if="objClass(o.id) === 'bad'" class="item__mk item__mk--bad">✕</span>
              </button>
            </div>
            <div class="col">
              <div class="mono-h">Técnica</div>
              <button
                v-for="t in techniques"
                :key="t.id"
                class="item"
                :class="tecClass(t.id)"
                @click="chooseTech(t.id)"
              >
                {{ t.text }}
              </button>
            </div>
          </div>

          <div v-if="checked" class="hint" :class="allCorrect ? 'hint--ok' : 'hint--bad'">
            <template v-if="allCorrect">¡Todos los pairs correctos! Cada objeción con su técnica.</template>
            <template v-else>Revisa los pairs marcados en rojo y vuelve a emparejarlos.</template>
          </div>
          <div v-else-if="selObj" class="hint hint--info">Ahora elige la técnica que responde a esa objeción.</div>
        </div>
      </div>

      <footer class="foot">
        <button class="cta" :disabled="pairCount < 3" @click="comprobar">
          {{ checked && allCorrect ? 'Continuar' : 'Comprobar' }}
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* contenedor focus responsive */
.ej {
  min-height: 100vh;
  background: var(--paper);
}
.card {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--paper);
  color: var(--text);
}
@media (min-width: 900px) {
  .ej {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    background: radial-gradient(circle at 20% 0%, #eef0f4 0%, #e4e6eb 70%);
  }
  .card {
    width: 1400px;
    max-width: 100%;
    height: 880px;
    max-height: 88vh;
    min-height: 0;
    border: 1px solid var(--border-2);
    box-shadow: var(--shadow-panel);
    overflow: hidden;
  }
}

/* top bar */
.bar {
  height: 58px;
  flex: 0 0 auto;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
  background: #fff;
}
.bar__close {
  background: none;
  border: none;
  font-size: 18px;
  color: var(--text-faint);
  cursor: pointer;
  line-height: 1;
}
.bar__progress {
  flex: 1;
  height: 4px;
  background: var(--border);
}
.bar__fill {
  height: 100%;
  background: var(--green);
}
.bar__count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-soft);
}
@media (min-width: 900px) {
  .bar {
    height: 74px;
    gap: 24px;
    padding: 0 40px;
  }
  .bar__close {
    font-size: 22px;
  }
  .bar__count {
    font-size: 13px;
  }
}

/* content */
.content {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 30px 24px;
}
@media (min-width: 900px) {
  .content {
    padding: 44px 40px;
    align-items: flex-start;
  }
}
.inner {
  width: 900px;
  max-width: 100%;
}
.title {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
}
@media (min-width: 900px) {
  .title {
    font-size: 32px;
  }
}
.sub {
  font-size: 14px;
  color: var(--text-soft);
  margin: 6px 0 0;
}

/* columnas */
.cols {
  display: flex;
  gap: 24px;
  margin-top: 30px;
}
@media (min-width: 900px) {
  .cols {
    gap: 56px;
    margin-top: 34px;
  }
}
.col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.mono-h {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}

/* items */
.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #fff;
  border: 1px solid var(--border);
  border-left: 1px solid var(--border);
  padding: 16px 18px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.12s ease, background 0.12s ease;
}
@media (min-width: 900px) {
  .item {
    font-size: 15px;
    padding: 18px;
  }
}
.item:hover {
  border-color: var(--green);
}
.item.sel {
  border: 2px solid var(--green);
  background: #fff;
}
.item.matched {
  background: var(--green-wash);
  border: 1px solid var(--green-wash);
  border-left: 3px solid var(--green);
}
.item.ok {
  background: var(--green-wash);
  border: 1px solid var(--green);
  border-left: 3px solid var(--green);
}
.item.bad {
  background: var(--danger-wash);
  border: 1px solid var(--danger);
  border-left: 3px solid var(--danger);
}
.item__mk {
  color: var(--green);
  flex: 0 0 auto;
}
.item__mk--bad {
  color: var(--danger);
}

/* hint */
.hint {
  margin-top: 30px;
  padding: 16px 20px;
  font-size: 13.5px;
  line-height: 1.6;
  border-left: 3px solid;
}
.hint--info {
  background: var(--green-wash);
  border-color: var(--green);
  color: #2e5647;
}
.hint--ok {
  background: #f0f5f2;
  border-color: var(--green);
  color: #2e5647;
}
.hint--bad {
  background: var(--danger-wash);
  border-color: var(--danger);
  color: var(--danger-deep);
}

/* footer */
.foot {
  flex: 0 0 auto;
  border-top: 1px solid var(--border);
  padding: 16px 22px 20px;
  display: flex;
  justify-content: center;
  background: #fff;
}
.cta {
  background: var(--green);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 16px;
  width: 100%;
  border: none;
  cursor: pointer;
  font-family: var(--font-sans);
  transition: filter 0.12s ease;
}
.cta:hover:not(:disabled) {
  filter: brightness(1.08);
}
.cta:disabled {
  opacity: 0.4;
  cursor: default;
}
@media (min-width: 900px) {
  .foot {
    padding: 20px 40px;
  }
  .cta {
    width: auto;
    padding: 16px 70px;
  }
}
</style>
