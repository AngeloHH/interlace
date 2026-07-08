<script setup lang="ts">
// App shell top bar. Derived from the header of "51 · Panel del Manager · Home".
// Everything is optional:
//   · crumbs   → navigable breadcrumb ("← Equipo / Name / Profile")
//   · eyebrow  → uppercase mono kicker (shown when there are no crumbs)
//   · title    → title
//   · subtitle → secondary line below the title
//   · slot #lead    → content to the left of the title (e.g. an avatar)
//   · slot #actions → buttons on the right
type Crumb = { label: string; to?: string }
defineProps<{
  eyebrow?: string
  title?: string
  subtitle?: string
  crumbs?: Crumb[]
}>()
</script>

<template>
  <header class="topbar">
    <div class="topbar__left">
      <div v-if="$slots.lead" class="topbar__lead"><slot name="lead" /></div>
      <div class="topbar__main">
        <nav v-if="crumbs && crumbs.length" class="crumbs">
          <template v-for="(c, i) in crumbs" :key="i">
            <NuxtLink v-if="c.to && i < crumbs.length - 1" :to="c.to" class="crumbs__link">{{ c.label }}</NuxtLink>
            <span v-else class="crumbs__item" :class="{ 'crumbs__item--here': i === crumbs.length - 1 }">{{ c.label }}</span>
            <span v-if="i < crumbs.length - 1" class="crumbs__sep">/</span>
          </template>
        </nav>
        <div v-else-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>

        <h2 v-if="title" class="topbar__title">{{ title }}</h2>
        <div v-if="subtitle" class="topbar__sub">{{ subtitle }}</div>
      </div>
    </div>

    <div class="topbar__actions">
      <slot name="actions">
        <span class="topbar__period">Semana 24 ▾</span>
        <button class="btn btn-ghost">Exportar</button>
        <button class="btn btn-primary">Asignar práctica</button>
      </slot>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  min-height: var(--topbar-h);
  flex: 0 0 auto;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 32px;
  background: #fff;
}
.topbar__left {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}
.topbar__lead {
  flex: 0 0 auto;
}
.topbar__main {
  min-width: 0;
}
.topbar__title {
  font-size: 22px;
}
.topbar__sub {
  font-size: 12.5px;
  color: var(--text-soft);
  margin-top: 2px;
}

/* breadcrumb */
.crumbs {
  font-size: 12px;
  color: var(--text-soft);
  margin-bottom: 8px;
}
.crumbs__link {
  color: var(--text-soft);
  text-decoration: none;
}
.crumbs__link:hover {
  color: var(--text);
}
.crumbs__item--here {
  color: var(--text);
  font-weight: 600;
}
.crumbs__sep {
  margin: 0 6px;
  color: var(--border-strong);
}

.topbar__actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 0 0 auto;
}
.topbar__period {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-soft);
}

/* On mobile: less padding, smaller title, and actions that scroll horizontally. */
@media (max-width: 899px) {
  .topbar {
    flex-wrap: wrap;
    gap: 10px 14px;
    padding: 12px 18px;
  }
  .topbar__title {
    font-size: 19px;
  }
  .topbar__actions {
    gap: 10px;
    width: 100%;
    overflow-x: auto;
  }
}
</style>
