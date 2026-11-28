<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'
import { lambdaFor, poissonYield } from './yield-model'

/**
 * Why splitting a large die into chiplets buys yield: the same Poisson model as the figure above,
 * with the total product area, the defect density and the chiplet count as controls.
 *
 * Compare the silicon area needed to supply one working monolith or a set of known-good
 * chiplets. Fabrication yield comes from yield-model.ts.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const isEnglish = useIsEnglish()
const area = ref(800)
const density = ref(0.1)
const chiplets = ref(4)

const chipletArea = computed(() => area.value / chiplets.value)
const monolithic = computed(() => poissonYield(lambdaFor(area.value, density.value)))
const perChiplet = computed(() => poissonYield(lambdaFor(chipletArea.value, density.value)))
const areaPerGoodMono = computed(() => area.value / monolithic.value)
const areaPerGoodChiplet = computed(() => area.value / perChiplet.value)
const areaRatio = computed(() => areaPerGoodMono.value / areaPerGoodChiplet.value)

function num(value: number, digits = 0): string {
  return value.toLocaleString(isEnglish.value ? 'en-GB' : 'pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

const percent = (value: number) => `${num(value * 100, value < 0.1 ? 2 : 0)}%`
const areaText = (value: number) => `${num(value, 0)} mm²`

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Chiplet yield calculator',
        area: 'Total product area',
        density: 'Defect density D₀',
        count: 'Chiplet count',
        monolithic: 'One monolithic die',
        chipletDesign: 'Chiplet design',
        yield: 'Fabrication yield per die',
        silicon: 'Silicon per set of good dies',
        ratio: 'Silicon area ratio (monolith / chiplets)',
        note:
          'The Poisson model estimates the yield of each die from its area. The calculation assumes equal-sized chiplets and selects working dies before assembly. It covers silicon area and leaves out assembly losses, interposer area and extra circuitry for die-to-die links.',
        source: 'Source',
      }
    : {
        title: 'Calculadora de rendimento de chiplets',
        area: 'Área total do produto',
        density: 'Densidade de defeitos D₀',
        count: 'Número de chiplets',
        monolithic: 'Um die monolítico',
        chipletDesign: 'Projeto com chiplets',
        yield: 'Rendimento de fabricação por die',
        silicon: 'Silício por conjunto de dies bons',
        ratio: 'Razão entre áreas de silício (monólito / chiplets)',
        note:
          'O modelo de Poisson estima o rendimento de cada die pela sua área. A conta usa chiplets de mesmo tamanho e seleciona os dies bons antes da montagem. Ficam fora as perdas na montagem, a área do interposer e os circuitos adicionais para ligar os dies.',
        source: 'Fonte',
      },
)
</script>

<template>
  <div class="chiplet-yield" role="group" :aria-label="t.title">
    <p class="chiplet-yield__title">{{ t.title }}</p>

    <label class="chiplet-yield__slider">
      <span>{{ t.area }}: <strong>{{ areaText(area) }}</strong></span>
      <input v-model.number="area" type="range" min="200" max="830" step="10" />
    </label>
    <label class="chiplet-yield__slider">
      <span>{{ t.density }}: <strong>{{ num(density, 2) }} cm⁻²</strong></span>
      <input v-model.number="density" type="range" min="0.05" max="1" step="0.05" />
    </label>
    <label class="chiplet-yield__slider">
      <span>{{ t.count }}: <strong>{{ chiplets }}</strong></span>
      <input v-model.number="chiplets" type="range" min="1" max="8" step="1" />
    </label>

    <table class="chiplet-yield__table">
      <caption class="chiplet-yield__caption">{{ t.yield }}</caption>
      <thead>
        <tr>
          <th scope="col"></th>
          <th scope="col">{{ t.monolithic }}</th>
          <th scope="col">{{ t.chipletDesign }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">{{ t.yield }}</th>
          <td>{{ percent(monolithic) }}</td>
          <td>{{ percent(perChiplet) }}</td>
        </tr>
        <tr>
          <th scope="row">{{ t.silicon }}</th>
          <td>{{ areaText(areaPerGoodMono) }}</td>
          <td>{{ areaText(areaPerGoodChiplet) }}</td>
        </tr>
      </tbody>
    </table>

    <p class="chiplet-yield__result" aria-live="polite">
      {{ t.ratio }} <strong>{{ num(areaRatio, 2) }}×</strong>
    </p>

    <p class="chiplet-yield__note">
      {{ t.note }}
      <span class="chiplet-yield__source">{{ t.source }}:</span>
      <Cite id="leachman-yield" />
    </p>
  </div>
</template>

<style scoped>
.chiplet-yield {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.chiplet-yield__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.chiplet-yield__slider {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}
.chiplet-yield__slider input {
  width: 100%;
  max-width: 360px;
}
.chiplet-yield__table {
  width: 100%;
  margin: 0.75rem 0 0.4rem;
  border-collapse: collapse;
  font-size: 0.85rem;
}
.chiplet-yield__caption {
  text-align: left;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  padding-bottom: 0.25rem;
}
.chiplet-yield__table th,
.chiplet-yield__table td {
  padding: 0.3rem 0.4rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.chiplet-yield__table th:first-child,
.chiplet-yield__table td:first-child {
  text-align: left;
}
.chiplet-yield__result {
  margin: 0.6rem 0 0.4rem;
}
.chiplet-yield__note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.chiplet-yield__source {
  margin-left: 0.25rem;
}
</style>
