<script setup lang="ts">
// Login / Signup — responsive.
//  · Desktop (≥900px): dual-panel layout "65 · Login/Registro — PC".
//  · Mobile / tablet (<900px): single-column dark layout "23a · 01 · Iniciar sesión".
definePageMeta({ layout: 'auth' })

const { login } = useAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

// No backend yet: flag the session and navigate.
//  · Sign in / SSO           → manager panel.
//  · Create account / Sign up → onboarding (the user has not configured anything yet).
const enter = () => {
  login()
  navigateTo('/')
}
const register = () => {
  login()
  navigateTo('/onboarding')
}

const stats = [
  { value: '+38%', label: 'tasa de cierre' },
  { value: '12k', label: 'vendedores' },
  { value: '4.8★', label: 'valoración' },
]
</script>

<template>
  <!-- ===================== DESKTOP ===================== -->
  <div class="auth auth--desktop">
    <!-- brand panel -->
    <div class="brandside">
      <div class="brandside__logo">
        <span class="brandside__mark" />
        <span class="brandside__name">Cadencia</span>
      </div>
      <div class="brandside__pitch">
        <div class="eyebrow brandside__kicker">Entrenamiento de llamadas de negocio</div>
        <h1 class="brandside__headline">Casi todo se decide en una conversación.</h1>
        <p class="brandside__lede">
          Practica objeciones, cierres y seguimientos con escenarios reales — sin
          arriesgar un solo cliente.
        </p>
        <div class="brandside__stats">
          <div v-for="s in stats" :key="s.label">
            <div class="brandside__stat-value">{{ s.value }}</div>
            <div class="brandside__stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- form -->
    <div class="formside">
      <div class="form">
        <div class="tabs">
          <button class="tab tab--active">Entrar</button>
          <button class="tab" @click="register">Crear cuenta</button>
        </div>

        <h2 class="form__title">Bienvenido de vuelta</h2>
        <p class="form__sub">Continúa tu racha donde la dejaste.</p>

        <button class="btn btn-ghost btn-block sso" @click="enter">
          <span>◨</span> Continuar con SSO corporativo
        </button>

        <div class="divider">
          <span class="divider__line" />
          <span class="divider__text">o con tu correo</span>
          <span class="divider__line" />
        </div>

        <label class="field-label">Correo</label>
        <input v-model="email" class="input" type="email" placeholder="ana.torres@empresa.com" />

        <div class="field-row">
          <span class="field-label">Contraseña</span>
          <a class="link" href="#">¿Olvidaste?</a>
        </div>
        <div class="input input--password">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••••"
          />
          <button
            class="reveal"
            type="button"
            aria-label="Mostrar contraseña"
            @click="showPassword = !showPassword"
          >
            👁
          </button>
        </div>

        <button class="btn btn-primary btn-block submit" @click="enter">Entrar</button>

        <p class="form__foot">
          ¿No tienes cuenta? <b class="link" @click="register">Crear una gratis</b>
        </p>
      </div>
    </div>
  </div>

  <!-- ===================== MOBILE (23a · 01) ===================== -->
  <div class="m">
    <div class="m__brand">
      <span class="m__mark" />
      <span class="m__name">Cadencia</span>
    </div>

    <h1 class="m__headline">Entrena tus llamadas</h1>
    <p class="m__sub">Inicia sesión para continuar tu racha.</p>

    <div class="m__fields">
      <div class="m__field">
        <label class="m__label">Correo</label>
        <input v-model="email" class="m__input" type="email" placeholder="ana.torres@empresa.com" />
      </div>
      <div class="m__field">
        <label class="m__label">Contraseña</label>
        <div class="m__input m__input--password">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••"
          />
          <button
            class="m__reveal"
            type="button"
            aria-label="Mostrar contraseña"
            @click="showPassword = !showPassword"
          >
            ◡
          </button>
        </div>
      </div>
    </div>

    <a class="m__forgot" href="#">¿Olvidaste tu contraseña?</a>

    <button class="m__login" @click="enter">Iniciar sesión</button>

    <div class="m__divider"><span /><small>o</small><span /></div>

    <button class="m__sso" @click="enter">Entrar con SSO corporativo</button>

    <p class="m__foot">
      ¿No tienes cuenta? <b @click="register">Regístrate</b>
    </p>
  </div>
</template>

<style scoped>
/* ============ DESKTOP ============ */
.auth {
  width: 1400px;
  max-width: 100%;
  height: 880px;
  max-height: 90vh;
  display: flex;
  background: var(--paper);
  overflow: hidden;
  box-shadow: var(--shadow-panel);
  border: 1px solid var(--border-2);
  color: var(--text);
}
.brandside {
  width: 40%;
  flex: 0 0 auto;
  background: var(--ink);
  color: #fff;
  padding: 56px 52px;
  display: flex;
  flex-direction: column;
}
.brandside__logo {
  display: flex;
  align-items: center;
  gap: 11px;
}
.brandside__mark {
  width: 28px;
  height: 28px;
  background: var(--green);
}
.brandside__name {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
}
.brandside__pitch {
  margin-top: auto;
}
.brandside__kicker {
  color: var(--green-sage);
  margin-bottom: 18px;
}
.brandside__headline {
  font-family: var(--font-serif);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.15;
}
.brandside__lede {
  font-size: 15px;
  color: var(--text-on-dark);
  line-height: 1.6;
  margin: 18px 0 0;
  max-width: 400px;
}
.brandside__stats {
  display: flex;
  gap: 28px;
  margin-top: 32px;
}
.brandside__stat-value {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  color: var(--green-mint);
}
.brandside__stat-label {
  font-size: 11.5px;
  color: var(--text-on-dark-faint);
}
.formside {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  min-width: 0;
}
.form {
  width: 400px;
  max-width: 100%;
}
.tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 28px;
}
.tab {
  background: none;
  border: none;
  padding: 0 2px 12px;
  border-bottom: 2px solid transparent;
  color: var(--text-faint);
  font-size: 15px;
  font-family: var(--font-sans);
  cursor: pointer;
}
.tab--active {
  border-bottom-color: var(--green);
  color: var(--text);
  font-weight: 600;
}
.form__title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
}
.form__sub {
  font-size: 13px;
  color: var(--text-soft);
  margin: 4px 0 0;
}
.sso {
  margin-top: 24px;
  padding: 13px;
  font-size: 14px;
}
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0;
}
.divider__line {
  flex: 1;
  height: 1px;
  background: var(--border);
}
.divider__text {
  font-size: 11px;
  color: var(--text-faint);
}
.field-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
  display: block;
  margin-bottom: 7px;
}
.field-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 16px 0 7px;
}
.input {
  width: 100%;
  border: 1px solid var(--border-strong);
  padding: 12px 13px;
  font-size: 14px;
  font-family: var(--font-sans);
  border-radius: 0;
  background: #fff;
  color: var(--text);
}
.input:focus {
  outline: none;
  border-color: var(--green);
}
.input--password {
  display: flex;
  align-items: center;
  padding: 0;
}
.input--password input {
  flex: 1;
  border: none;
  padding: 12px 13px;
  font-size: 14px;
  font-family: var(--font-sans);
  background: transparent;
  color: var(--text);
}
.input--password input:focus {
  outline: none;
}
.reveal {
  background: none;
  border: none;
  padding: 0 13px;
  cursor: pointer;
  font-size: 14px;
}
.link {
  font-size: 12px;
  color: var(--green);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}
.submit {
  margin-top: 22px;
  padding: 14px;
  font-size: 15px;
}
.form__foot {
  text-align: center;
  font-size: 12.5px;
  color: var(--text-soft);
  margin-top: 16px;
}

/* ============ MOBILE (23a · 01) ============ */
.m {
  display: none; /* hidden on desktop; enabled via media query */
  width: 100%;
  max-width: 460px;
  min-height: 100vh;
  flex-direction: column;
  padding: 44px 30px calc(30px + env(safe-area-inset-bottom));
  background: var(--ink);
  color: #fff;
  font-family: var(--font-sans);
}
.m__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}
.m__mark {
  width: 38px;
  height: 38px;
  background: var(--green);
}
.m__name {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
}
.m__headline {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
  margin: 40px 0 8px;
}
.m__sub {
  font-size: 14px;
  color: var(--text-on-dark);
  margin: 0;
}
.m__fields {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.m__label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #7a837e;
  display: block;
  margin-bottom: 6px;
}
.m__input {
  width: 100%;
  background: var(--ink-surface);
  border: 1px solid var(--ink-border);
  padding: 14px 15px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: #edeeec;
  border-radius: 0;
}
.m__input:focus {
  outline: none;
  border-color: var(--green);
}
.m__input--password {
  display: flex;
  align-items: center;
  padding: 0;
}
.m__input--password input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 14px 15px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: #edeeec;
}
.m__input--password input:focus {
  outline: none;
}
.m__reveal {
  background: none;
  border: none;
  color: #7a837e;
  font-size: 15px;
  padding: 0 15px;
  cursor: pointer;
}
.m__forgot {
  display: block;
  text-align: right;
  font-size: 12px;
  color: var(--green-mint);
  margin-top: 10px;
  text-decoration: none;
}
.m__login {
  background: var(--green);
  color: #fff;
  text-align: center;
  font-weight: 600;
  font-size: 15px;
  padding: 15px;
  margin-top: 20px;
  border: none;
  border-radius: 0;
  font-family: var(--font-sans);
  cursor: pointer;
}
.m__divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
}
.m__divider span {
  flex: 1;
  height: 1px;
  background: #2a2e2c;
}
.m__divider small {
  font-size: 11px;
  color: #7a837e;
}
.m__sso {
  width: 100%;
  border: 1px solid var(--ink-border);
  background: transparent;
  color: #fff;
  text-align: center;
  font-size: 13.5px;
  font-weight: 600;
  padding: 13px;
  border-radius: 0;
  font-family: var(--font-sans);
  cursor: pointer;
}
.m__foot {
  margin-top: auto;
  padding-top: 28px;
  text-align: center;
  font-size: 12.5px;
  color: var(--text-faint);
}
.m__foot b {
  color: var(--green-mint);
  font-weight: 600;
  cursor: pointer;
}

/* ============ RESPONSIVE SWITCH ============ */
@media (max-width: 899px) {
  .auth--desktop {
    display: none;
  }
  .m {
    display: flex;
  }
}
</style>
