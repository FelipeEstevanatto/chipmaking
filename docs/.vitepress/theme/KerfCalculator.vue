<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'
import {
  LENGTH_DEFAULT,
  LENGTH_MAX,
  LENGTH_MIN,
  LENGTH_STEP,
  LOSS_DEFAULT,
  LOSS_MAX,
  LOSS_MIN,
  LOSS_STEP,
  THICKNESS_DEFAULT,
  THICKNESS_MAX,
  THICKNESS_MIN,
  THICKNESS_STEP,
  kerfUm,
  utilisation,
  wafersPerIngot,
} from './kerf-model'

/**
 * Wafers per ingot, from the geometry of the cut.
 *
 * The controls start with an illustrative solar-wafer setup. The calculation models full
 * wafer-and-kerf pitches in the length available for slicing.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const isEnglish = useIsEnglish()
const length = ref(LENGTH_DEFAULT)
const thickness = ref(THICKNESS_DEFAULT)
const loss = ref(LOSS_DEFAULT)

const wafers = computed(() => wafersPerIngot(length.value, thickness.value, loss.value))
const kerf = computed(() => kerfUm(thickness.value, loss.value))
const use = computed(() => utilisation(thickness.value, loss.value))

function num(value: number, digits = 0): string {
  return value.toLocaleString(isEnglish.value ? 'en-GB' : 'pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Wafers per ingot',
        length: 'Ingot length',
        thickness: 'Wafer thickness',
        loss: 'Kerf loss',
        wafers: 'Wafers per ingot',
        kerf: 'Equivalent kerf width',
        use: 'Silicon used',
        note:
          'The starting dimensions illustrate solar-wafer slicing. The 30% loss is the cited estimate for a slurry saw. The count uses whole pitches, each equal to wafer thickness plus kerf. End cuts and later finishing steps are outside the calculation.',
        source: 'Source',
      }
    : {
        title: 'Wafers por lingote',
        length: 'Comprimento do lingote',
        thickness: 'Espessura do wafer',
        loss: 'Perda de kerf',
        wafers: 'Wafers por lingote',
        kerf: 'Largura de kerf equivalente',
        use: 'Silício aproveitado',
        note:
          'As dimensões iniciais ilustram o corte de wafers solares. A perda de 30% vem da estimativa para a serra com lama abrasiva. A conta só inclui passos inteiros de corte, cada um com a espessura do wafer mais o kerf. O descarte das pontas e o acabamento ficam fora da conta.',
        source: 'Fonte',
      },
)

const barWidth = computed(() => `${Math.round(use.value * 100)}%`)
</script>

<template>
  <div class="kerf-calc" role="group" :aria-label="t.title">
    <p class="kerf-calc__title">{{ t.title }}</p>

    <label class="kerf-calc__slider">
      <span>{{ t.length }}: <strong>{{ num(length) }} mm</strong></span>
      <input v-model.number="length" type="range" :min="LENGTH_MIN" :max="LENGTH_MAX" :step="LENGTH_STEP" />
    </label>
    <label class="kerf-calc__slider">
      <span>{{ t.thickness }}: <strong>{{ num(thickness) }} µm</strong></span>
      <input v-model.number="thickness" type="range" :min="THICKNESS_MIN" :max="THICKNESS_MAX" :step="THICKNESS_STEP" />
    </label>
    <label class="kerf-calc__slider">
      <span>{{ t.loss }}: <strong>{{ num(loss) }}%</strong></span>
      <input v-model.number="loss" type="range" :min="LOSS_MIN" :max="LOSS_MAX" :step="LOSS_STEP" />
    </label>

    <p class="kerf-calc__result" aria-live="polite">
      {{ t.wafers }}: <strong>{{ num(wafers) }}</strong>
    </p>

    <ul class="kerf-calc__facts">
      <li>
        <span>{{ t.kerf }}</span>
        <strong>{{ num(kerf, 0) }} µm</strong>
      </li>
      <li>
        <span>{{ t.use }}</span>
        <strong>{{ num(use * 100, 0) }}%</strong>
      </li>
    </ul>

    <div class="kerf-calc__bar" role="img" :aria-label="`${t.use}: ${num(use * 100, 0)}%`">
      <span class="kerf-calc__bar-used" :style="{ width: barWidth }" />
    </div>

    <p class="kerf-calc__note">
      {{ t.note }}
      <span class="kerf-calc__source">{{ t.source }}:</span>
      <Cite id="saimm" />
    </p>
  </div>
</template>

<style scoped>
.kerf-calc {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.kerf-calc__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.kerf-calc__slider {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}
.kerf-calc__slider input {
  width: 100%;
  max-width: 360px;
}
.kerf-calc__result {
  margin: 0.6rem 0 0.4rem;
  font-size: 1.05rem;
}
.kerf-calc__facts {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin: 0 0 0.6rem;
  padding: 0;
  font-size: 0.85rem;
}
.kerf-calc__facts li {
  display: flex;
  gap: 0.35rem;
  align-items: baseline;
}
.kerf-calc__bar {
  height: 14px;
  max-width: 420px;
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
.kerf-calc__bar-used {
  display: block;
  height: 100%;
  background: var(--vp-c-brand-1);
}
.kerf-calc__note {
  margin: 0.7rem 0 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.kerf-calc__source {
  margin-left: 0.25rem;
}
</style>
