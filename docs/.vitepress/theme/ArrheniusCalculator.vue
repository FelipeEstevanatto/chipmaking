<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'

/**
 * The Arrhenius test-time trade-off: how many hours at the test temperature stand in for a target
 * life at the use temperature.
 *
 * The chapter writes the factor as exp[−(Ea/kB)(1/Tu − 1/Tt)], which is the test/use time ratio.
 * The acceleration is its inverse. Showing both keeps the sign honest and lets the reader see why
 * a hot test is shorter.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const K_B = 8.617333262e-5 // eV/K
const isEnglish = useIsEnglish()
const activation = ref(0.7)
const useTemp = ref(55)
const testTemp = ref(125)
const lifeYears = ref(15)

const ratio = computed(() => {
  const useK = useTemp.value + 273.15
  const testK = testTemp.value + 273.15
  return Math.exp(-(activation.value / K_B) * (1 / useK - 1 / testK))
})
const acceleration = computed(() => 1 / ratio.value)
const testHours = computed(() => lifeYears.value * 8760 * ratio.value)

const duration = computed(() => {
  const hours = testHours.value
  if (hours >= 1) return `${num(hours, hours < 10 ? 1 : 0)} h`
  if (hours >= 1 / 60) return `${num(hours * 60, 1)} min`
  return `${num(hours * 3600, 1)} s`
})

function num(value: number, digits = 0): string {
  return value.toLocaleString(isEnglish.value ? 'en-GB' : 'pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Arrhenius test time',
        activation: 'Activation energy Ea',
        use: 'Use temperature',
        test: 'Test temperature',
        life: 'Target life',
        acceleration: 'Acceleration (use/test)',
        hours: 'Test duration for the target life',
        note:
          'This calculator assumes continuous operation at the selected use temperature. The AEC-Q100 example uses a separate automotive duty cycle and calculates 1,393 h.',
        source: 'Source',
      }
    : {
        title: 'Tempo de teste por Arrhenius',
        activation: 'Energia de ativação Ea',
        use: 'Temperatura de uso',
        test: 'Temperatura de teste',
        life: 'Vida-alvo',
        acceleration: 'Aceleração (uso/teste)',
        hours: 'Duração do teste para a vida-alvo',
        note:
          'A calculadora supõe operação contínua na temperatura de uso selecionada. O exemplo da AEC-Q100 usa um perfil automotivo e calcula 1.393 h.',
        source: 'Fonte',
      },
)
</script>

<template>
  <div class="arrhenius" role="group" :aria-label="t.title">
    <p class="arrhenius__title">{{ t.title }}</p>

    <label class="arrhenius__slider">
      <span>{{ t.activation }}: <strong>{{ num(activation, 2) }} eV</strong></span>
      <input v-model.number="activation" type="range" min="0.3" max="1.2" step="0.01" />
    </label>
    <label class="arrhenius__slider">
      <span>{{ t.use }}: <strong>{{ num(useTemp) }} °C</strong></span>
      <input v-model.number="useTemp" type="range" min="25" max="85" step="1" />
    </label>
    <label class="arrhenius__slider">
      <span>{{ t.test }}: <strong>{{ num(testTemp) }} °C</strong></span>
      <input v-model.number="testTemp" type="range" min="100" max="175" step="1" />
    </label>
    <label class="arrhenius__slider">
      <span>{{ t.life }}: <strong>{{ num(lifeYears) }} {{ isEnglish ? 'years' : 'anos' }}</strong></span>
      <input v-model.number="lifeYears" type="range" min="1" max="20" step="1" />
    </label>

    <dl class="arrhenius__results" aria-live="polite">
      <div>
        <dt>{{ t.acceleration }}</dt>
        <dd>{{ num(acceleration, acceleration < 10 ? 1 : 0) }}×</dd>
      </div>
      <div>
        <dt>{{ t.hours }}</dt>
        <dd>{{ duration }}</dd>
      </div>
    </dl>

    <p class="arrhenius__note">
      {{ t.note }}
      <span class="arrhenius__source">{{ t.source }}:</span>
      <Cite id="rel-aec-q100" />
    </p>
  </div>
</template>

<style scoped>
.arrhenius {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.arrhenius__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.arrhenius__slider {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}
.arrhenius__slider input {
  width: 100%;
  max-width: 360px;
}
.arrhenius__results {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  margin: 0.75rem 0 0.5rem;
}
.arrhenius__results div {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}
.arrhenius__results dt {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.arrhenius__results dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}
.arrhenius__note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.arrhenius__source {
  margin-left: 0.25rem;
}
</style>
