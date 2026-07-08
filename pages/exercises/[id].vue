<script setup lang="ts">
// Exercise dispatcher by :id. Hard-coded for now; will come from the backend later.
//   /exercises/1 → choose the best answer (#13)
//   /exercises/2 → mini roleplay (#14)
//   /exercises/3 → spot the mistake (4-person chat, first seller is wrong)
//   /exercises/4 → fill the gap in the script
//   /exercises/5 → match objection to technique
//   /exercises/6 → live multitasking (several clients)
//   /exercises/7 → 1v1 speed duel (#48)
definePageMeta({ layout: false })

const route = useRoute()
const kind = computed(() => {
  const id = String(route.params.id)
  if (id === '2') return 'roleplay'
  if (id === '3') return 'detect'
  if (id === '4') return 'fill'
  if (id === '5') return 'match'
  if (id === '6') return 'multitasking'
  if (id === '7') return 'speedduel'
  return 'choose'
})
</script>

<template>
  <ExRoleplay v-if="kind === 'roleplay'" />
  <ExDetect v-else-if="kind === 'detect'" />
  <ExFill v-else-if="kind === 'fill'" />
  <ExMatch v-else-if="kind === 'match'" />
  <ExMultitasking v-else-if="kind === 'multitasking'" />
  <ExSpeedDuel v-else-if="kind === 'speedduel'" />
  <ExChoose v-else />
</template>
