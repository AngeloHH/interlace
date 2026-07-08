<script setup lang="ts">
// App shell sidebar (Manager Panel).
// Derived from design "51 · Panel del Manager · Home".
const nav = [
  { icon: 'home', label: 'Home', to: '/' },
  { icon: 'route', label: 'Ruta', to: '/route' },
  { icon: 'record_voice_over', label: 'Práctica', to: '/practice' },
  { icon: 'groups', label: 'Equipo', to: '/team' },
  { icon: 'hub', label: 'Redes conectadas', to: '/networks' },
  { icon: 'build', label: 'Management', to: '/management' },
]

// `open` controls the drawer state on mobile; `close` closes it after navigating.
defineProps<{ open?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const route = useRoute()
const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path.startsWith(to)

const { logout } = useAuth()
const signOut = () => {
  emit('close')
  logout()
  navigateTo('/login')
}
</script>

<template>
  <aside class="sidebar" :class="{ 'sidebar--open': open }">
    <div class="brand">
      <span class="brand__mark" />
      <span class="brand__name">Cadencia</span>
    </div>
    <div class="sidebar__kicker">Panel del manager</div>

    <nav class="nav">
      <NuxtLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="nav__item"
        :class="{ 'nav__item--active': isActive(item.to) }"
        @click="emit('close')"
      >
        <span class="nav__icon"><AppIcon :name="item.icon" :size="20" :fill="isActive(item.to)" /></span>
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="sidebar__foot">
      <NuxtLink to="/organization" class="nav__item" :class="{ 'nav__item--active': isActive('/organization') }" @click="emit('close')">
        <span class="nav__icon"><AppIcon name="apartment" :size="20" :fill="isActive('/organization')" /></span>Organización
        <span class="nav__sub" title="Tiene subsecciones">›</span>
      </NuxtLink>
      <div class="user">
        <div class="user__avatar">M</div>
        <div class="user__meta">
          <div class="user__name">Marta Ríos</div>
          <div class="user__role">Sales Manager</div>
        </div>
        <button class="user__logout" title="Salir" aria-label="Salir" @click="signOut">
          <AppIcon name="logout" :size="18" />
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-w);
  flex: 0 0 auto;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 24px 0;
}

/* On mobile the sidebar is a drawer that slides over the content. */
@media (max-width: 899px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 60;
    transform: translateX(-100%);
    transition: transform 0.24s ease;
    box-shadow: 0 0 60px rgba(0, 0, 0, 0.4);
  }
  .sidebar--open {
    transform: translateX(0);
  }
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 24px 8px;
}
.brand__mark {
  width: 26px;
  height: 26px;
  background: var(--green);
}
.brand__name {
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 600;
}
.sidebar__kicker {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.14em;
  color: var(--green-sage);
  text-transform: uppercase;
  padding: 0 24px 24px;
}
.nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 12px;
}
.nav__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  font-size: 14px;
  color: var(--text-on-dark);
  text-decoration: none;
  border-left: 3px solid transparent;
}
.nav__item:hover {
  color: #fff;
  background: rgba(127, 211, 172, 0.08);
}
.nav__item--active {
  color: #fff;
  font-weight: 600;
  background: rgba(127, 211, 172, 0.14);
  border-left-color: var(--green-line);
}
.nav__icon {
  width: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.nav__sub {
  margin-left: auto;
  color: var(--green-sage);
  font-size: 15px;
  line-height: 1;
}
.sidebar__foot {
  margin-top: auto;
  padding: 0 12px;
}
.user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 14px 0;
  border-top: 1px solid #2a2e2c;
  margin-top: 8px;
}
.user__avatar {
  width: 36px;
  height: 36px;
  background: var(--green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 16px;
}
.user__meta {
  min-width: 0;
}
.user__name {
  font-size: 13px;
  font-weight: 600;
}
.user__role {
  font-size: 11px;
  color: #7a837e;
}
.user__logout {
  margin-left: auto;
  background: none;
  border: none;
  color: #7a837e;
  cursor: pointer;
  font-size: 15px;
  padding: 4px;
  line-height: 1;
}
.user__logout:hover {
  color: #fff;
}
</style>
