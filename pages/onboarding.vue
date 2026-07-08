<script setup lang="ts">
// Onboarding flow (Block A). Responsive:
//  · Mobile (<900px): full-screen phone screen (Onboarding mobile design).
//  · Desktop (≥900px): "focus mode" card 1400×820 (Onboarding - PC design).
// 01–03 implemented; 04–18 will be added. See [[cadencia-design-source]].
definePageMeta({ layout: false })

const step = ref(0)
const last = 14 // index of the last implemented screen

const next = () => {
  if (step.value < last) step.value++
  else finish()
}
// Skip or finish onboarding: go to the panel.
const finish = () => navigateTo('/')
</script>

<template>
  <div class="onb">
    <OnbProblem v-if="step === 0" @continue="next" @skip="finish" />
    <OnbProblems v-else-if="step === 1" @continue="next" @skip="finish" />
    <OnbSolution v-else-if="step === 2" @continue="next" />
    <OnbIndustry v-else-if="step === 3" @continue="next" />
    <OnbRole v-else-if="step === 4" @continue="next" />
    <OnbFindRole v-else-if="step === 5" @continue="next" />
    <OnbMeet v-else-if="step === 6" @continue="next" />
    <OnbSector v-else-if="step === 7" @continue="next" />
    <OnbPlans v-else-if="step === 8" @continue="next" />
    <OnbGoal v-else-if="step === 9" @continue="next" />
    <OnbFocus v-else-if="step === 10" @continue="next" />
    <OnbDiagnostic v-else-if="step === 11" @continue="next" />
    <OnbCalculating v-else-if="step === 12" @continue="next" />
    <OnbResult v-else-if="step === 13" @continue="next" />
    <OnbRoute v-else @continue="next" />
  </div>
</template>

<style scoped>
.onb {
  min-height: 100vh;
  background: var(--canvas);
}
@media (min-width: 900px) {
  .onb {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    background: radial-gradient(circle at 20% 0%, #eef0f4 0%, #e4e6eb 70%);
  }
}
</style>
