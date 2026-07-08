<script setup lang="ts">
// Material Symbols icon (Sharp variant — square corners, 90° cuts).
// Usage: <AppIcon name="home" :size="20" /> · use `fill` for the active state.
const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
    weight?: number
    fill?: boolean
  }>(),
  { size: 20, weight: 400, fill: false },
)

const fontSize = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size,
)
const varSettings = computed(
  () => `'FILL' ${props.fill ? 1 : 0}, 'wght' ${props.weight}, 'GRAD' 0, 'opsz' 24`,
)
</script>

<template>
  <span
    class="material-symbols-sharp"
    :style="{ fontSize, fontVariationSettings: varSettings }"
    aria-hidden="true"
    >{{ name }}</span
  >
</template>
