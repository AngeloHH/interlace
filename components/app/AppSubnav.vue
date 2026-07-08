<script setup lang="ts">
// Reusable secondary subtab panel. Single source of truth:
//   · Desktop (≥900px): white lateral column.
//   · Mobile (<900px): horizontal scrollable tab bar.
// Usage: <AppSubnav v-model="active" :items="['General', 'Integraciones']" />
//   items accepts plain strings or { label, value } when the value differs from the label.
type Item = string | { label: string; value: string }

defineProps<{ items: Item[]; modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()

const label = (i: Item) => (typeof i === 'string' ? i : i.label)
const value = (i: Item) => (typeof i === 'string' ? i : i.value)
</script>

<template>
  <nav class="subnav">
    <button
      v-for="i in items"
      :key="value(i)"
      class="subnav__item"
      :class="{ 'subnav__item--on': modelValue === value(i) }"
      @click="$emit('update:modelValue', value(i))"
    >
      {{ label(i) }}
    </button>
  </nav>
</template>

<style scoped>
.subnav {
  width: 210px;
  flex: 0 0 auto;
  border-right: 1px solid var(--border);
  background: #fff;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}
.subnav__item {
  text-align: left;
  font-size: 13px;
  padding: 10px 12px;
  color: var(--text-soft);
  background: none;
  border: none;
  border-left: 3px solid transparent;
  cursor: pointer;
  font-family: var(--font-sans);
  white-space: nowrap;
}
.subnav__item:hover {
  color: var(--text);
}
.subnav__item--on {
  color: var(--green);
  font-weight: 600;
  background: var(--green-wash);
  border-left-color: var(--green);
}

@media (max-width: 899px) {
  .subnav {
    width: auto;
    flex-direction: row;
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: 8px 12px;
    gap: 4px;
    overflow-x: auto;
    flex: 0 0 auto;
  }
  .subnav__item {
    border-left: none;
    border-bottom: 2px solid transparent;
    padding: 8px 10px;
  }
  .subnav__item--on {
    background: none;
    border-left: none;
    border-bottom-color: var(--green);
  }
}
</style>
