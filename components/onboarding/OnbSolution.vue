<script setup lang="ts">
// Onboarding 03 · The solution. Responsive: mobile (bullets) + desktop (features side panel).
defineEmits<{ continue: [] }>()

const features = [
  { icon: 'schedule', text: '5 minutos al día, con racha y niveles' },
  { icon: 'record_voice_over', text: 'Roleplay y objeciones de tu industria' },
  { icon: 'reviews', text: 'Feedback real sobre cada respuesta' },
]
</script>

<template>
  <!-- ===== MOBILE ===== -->
  <div class="only-mob">
    <OnbFrame :active="3" theme="light">
      <div class="wrap">
        <div class="brand">
          <span class="brand__mark" />
          <span class="brand__name">Cadencia</span>
        </div>
        <h2 class="title">Entrena tus llamadas como un juego. Gana como un profesional.</h2>
        <p class="lede">
          Lecciones cortas, simulaciones reales y objeciones a tu medida. Practicas en un
          lugar seguro para que ningún cliente pague tus errores.
        </p>
        <div class="bullets">
          <div v-for="f in features" :key="f.text" class="bullet">
            <span class="bullet__check">✓</span>
            <span>{{ f.text }}</span>
          </div>
        </div>
      </div>
      <template #foot>
        <button class="onb-cta onb-cta--block" @click="$emit('continue')">Empezar</button>
      </template>
    </OnbFrame>
  </div>

  <!-- ===== DESKTOP ===== -->
  <div class="only-pc">
    <section class="onbpc-card pc">
      <div class="pc__main">
        <div class="onbpc-progress">
          <span v-for="n in 6" :key="n" class="onbpc-seg" :class="{ on: n <= 3 }" />
        </div>
        <div class="pc__brand">
          <span class="pc__mark" />
          <span class="pc__brand-name">Cadencia</span>
        </div>
        <h2 class="pc__title">Entrena tus llamadas como un juego. Gana como un profesional.</h2>
        <p class="pc__lede">
          Lecciones cortas, simulaciones reales y objeciones a tu medida. Practicas en un
          lugar seguro para que ningún cliente pague tus errores.
        </p>
        <div class="pc__actions">
          <button class="onb-cta onb-cta--lg" @click="$emit('continue')">Empezar</button>
        </div>
      </div>
      <div class="pc__side">
        <div v-for="f in features" :key="f.text" class="pc__feature">
          <span class="pc__feature-icon"><AppIcon :name="f.icon" :size="20" /></span>
          <div class="pc__feature-text">{{ f.text }}</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---- mobile ---- */
.wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 40px 28px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
}
.brand__mark {
  width: 40px;
  height: 40px;
  background: var(--green);
}
.brand__name {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
}
.title {
  font-family: var(--font-serif);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
.lede {
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 16px 0 0;
}
.bullets {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.bullet {
  display: flex;
  gap: 11px;
  align-items: center;
  font-size: 13.5px;
}
.bullet__check {
  width: 22px;
  height: 22px;
  background: var(--green-wash);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex: 0 0 auto;
}

/* ---- desktop ---- */
.pc__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 72px;
}
.pc__brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 40px 0 24px;
}
.pc__mark {
  width: 44px;
  height: 44px;
  background: var(--green);
}
.pc__brand-name {
  font-family: var(--font-serif);
  font-size: 34px;
  font-weight: 600;
}
.pc__title {
  font-family: var(--font-serif);
  font-size: 44px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  max-width: 600px;
}
.pc__lede {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 18px 0 0;
  max-width: 540px;
}
.pc__actions {
  margin-top: 44px;
}
.pc__side {
  width: 520px;
  flex: 0 0 auto;
  background: #f2f3f0;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 48px;
  gap: 18px;
}
.pc__feature {
  background: #fff;
  border: 1px solid var(--border);
  border-left: 3px solid var(--green);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.pc__feature-icon {
  width: 30px;
  height: 30px;
  background: var(--green-wash);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.pc__feature-text {
  font-size: 14.5px;
  font-weight: 600;
}
</style>
