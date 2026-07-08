<script setup lang="ts">
// 60 · Certification · new — wrapper page for the wizard (CertWizard).
</script>

<template>
  <AppTopBar>
    <template #actions>
      <NuxtLink to="/" class="crumb">← Certificaciones</NuxtLink>
      <span class="crumb__sep">/</span>
      <span class="crumb__here">Nueva certificación</span>
      <span class="spacer" />
      <button class="btn btn-ghost">Guardar borrador</button>
      <button class="btn btn-primary" @click="navigateTo('/')">Crear y publicar</button>
    </template>
  </AppTopBar>

  <CertWizard />
</template>

<style scoped>
/* breadcrumb in the top bar */
.crumb {
  font-size: 12px;
  color: var(--text-soft);
  text-decoration: none;
}
.crumb__sep {
  color: var(--border-strong);
}
.crumb__here {
  font-size: 12px;
  color: var(--text);
  font-weight: 600;
}
.spacer {
  flex: 1;
}
</style>
