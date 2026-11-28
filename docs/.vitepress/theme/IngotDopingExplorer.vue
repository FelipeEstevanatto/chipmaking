<script setup lang="ts">
import { computed, ref } from 'vue'
import SourceNote from './SourceNote.vue'
import { useIsEnglish } from './locale'
import { DOPANTS, SOURCE_IDS, relativeConcentration, relativeResistivity, resistivityWindow } from './ingot-model'

const isEnglish = useIsEnglish()
const selected = ref('gallium')
const head = ref(115)
const tolerance = ref(10)
const pulled = ref(90)
const position = ref(50)

const lower = computed(() => 1 - tolerance.value / 100)
const upper = computed(() => 1 + tolerance.value / 100)
const meltFraction = computed(() => pulled.value / 100)

const comparison = computed(() =>
  DOPANTS.map((entry) => ({
    ...entry,
    ...resistivityWindow(entry.k, head.value / 100, lower.value, upper.value, meltFraction.value),
  })),
)
const cut = computed(() => comparison.value.find((entry) => entry.id === selected.value)!)

function resistivityAt(k: number, alongIngot: number): number {
  return head.value / 100 * relativeResistivity(k, alongIngot * meltFraction.value)
}

const sliceResistivity = computed(() => resistivityAt(cut.value.k, position.value / 100))
const sliceConcentration = computed(() => {
  const k = cut.value.k
  return relativeConcentration(k, position.value / 100 * meltFraction.value) / k
})
const sliceInSpec = computed(() =>
  sliceResistivity.value >= lower.value - 1e-12 && sliceResistivity.value <= upper.value + 1e-12,
)

const LEFT = 48
const RIGHT = 422
const TOP = 10
const BOTTOM = 160
const horizontalTicks = [0, 0.25, 0.5, 0.75, 1]
const verticalTicks = [0, 0.5, 1, 1.5]
const x = (fraction: number) => LEFT + fraction * (RIGHT - LEFT)
const y = (ratio: number) => BOTTOM - ratio / 1.6 * (BOTTOM - TOP)

const profile = computed(() =>
  Array.from({ length: 81 }, (_, i) => {
    const fraction = i / 80
    const point = `${x(fraction).toFixed(2)},${y(resistivityAt(cut.value.k, fraction)).toFixed(2)}`
    return `${i === 0 ? 'M' : 'L'} ${point}`
  }).join(' '),
)

const locale = computed(() => isEnglish.value ? 'en' : 'pt-BR')

function number(value: number, digits = 1): string {
  return value.toLocaleString(locale.value, { maximumFractionDigits: digits })
}

function pct(value: number, digits = 1): string {
  return `${number(value * 100, digits)}${isEnglish.value ? '%' : ' %'}`
}

function interval(start: number, end: number): string {
  return isEnglish.value ? `${pct(start)} to ${pct(end)}` : `${pct(start)} a ${pct(end)}`
}

const text = (value: { pt: string; en: string }) => (isEnglish.value ? value.en : value.pt)

const t = computed(() => isEnglish.value
  ? {
      title: 'Ingot doping explorer',
      dopant: 'Dopant',
      headSetting: 'Head resistivity (% of target)',
      tolerance: 'Tolerance around target',
      melt: 'Starting melt crystallised',
      kept: 'of the ingot within resistivity spec',
      keepInterval: 'Keep from the head',
      shareOfMelt: 'of the starting melt kept',
      none: 'No section meets the resistivity spec.',
      inputBand: 'Accepted range',
      resistivity: 'Resistivity (% of target)',
      along: 'Position along the grown ingot',
      head: 'Head',
      tail: 'Tail',
      trimHead: 'Head trim',
      trimTail: 'Tail trim',
      keep: 'Keep',
      slice: 'Inspect a slice',
      ofTarget: 'of target',
      vsHead: 'dopant concentration vs. head',
      inSpec: 'Within spec',
      outOfSpec: 'Outside spec',
      compare: 'Dopants under the same settings',
      coefficient: 'Coefficient k',
      sources: 'Sources',
      model: 'Batch Cz, with a well-mixed melt and no diffusion in the solid. The model uses one dopant, constant carrier mobility and a constant ingot diameter. It estimates trimming for resistivity only.',
    }
  : {
      title: 'Explorador de dopagem do lingote',
      dopant: 'Dopante',
      headSetting: 'Resistividade na cabeça (% da meta)',
      tolerance: 'Tolerância em torno da meta',
      melt: 'Fração solidificada do banho inicial',
      kept: 'do lingote na faixa de resistividade',
      keepInterval: 'Trecho a manter, a partir da cabeça',
      shareOfMelt: 'do banho inicial aproveitado',
      none: 'Nenhum trecho atende à faixa de resistividade.',
      inputBand: 'Faixa aceita',
      resistivity: 'Resistividade (% da meta)',
      along: 'Posição ao longo do lingote crescido',
      head: 'Cabeça',
      tail: 'Cauda',
      trimHead: 'Corte na cabeça',
      trimTail: 'Corte na cauda',
      keep: 'Aproveitado',
      slice: 'Inspecionar uma fatia',
      ofTarget: 'da meta',
      vsHead: 'a concentração de dopante na cabeça',
      inSpec: 'Dentro da faixa',
      outOfSpec: 'Fora da faixa',
      compare: 'Dopantes nas mesmas condições',
      coefficient: 'Coeficiente k',
      sources: 'Fontes',
      model: 'Cz em batelada, com banho bem misturado e sem difusão no sólido. O modelo usa um dopante, mobilidade constante dos portadores e lingote de diâmetro constante. O aproveitamento considera apenas a resistividade.',
    },
)
</script>

<template>
  <section class="ingot-explorer" :aria-label="t.title">
    <p class="ingot-explorer__title">{{ t.title }}</p>

    <div class="ingot-explorer__choices" role="group" :aria-label="t.dopant">
      <button
        v-for="entry in DOPANTS"
        :key="entry.id"
        type="button"
        :aria-pressed="selected === entry.id"
        @click="selected = entry.id"
      >{{ text(entry.label) }}</button>
    </div>

    <div class="ingot-explorer__inputs">
      <label>
        <span>{{ t.headSetting }}</span>
        <output>{{ pct(head / 100, 0) }}</output>
        <input v-model.number="head" type="range" min="60" max="150" step="1" :aria-valuetext="pct(head / 100, 0)" />
      </label>
      <label>
        <span>{{ t.tolerance }}</span>
        <output>±{{ pct(tolerance / 100, 0) }}</output>
        <input v-model.number="tolerance" type="range" min="5" max="30" step="1" :aria-valuetext="'±' + pct(tolerance / 100, 0)" />
      </label>
      <label>
        <span>{{ t.melt }}</span>
        <output>{{ pct(meltFraction, 0) }}</output>
        <input v-model.number="pulled" type="range" min="50" max="99" step="1" :aria-valuetext="pct(meltFraction, 0)" />
      </label>
    </div>

    <div class="ingot-explorer__result" role="status">
      <strong>{{ pct(cut.fraction) }}</strong>
      <div>
        {{ t.kept }}
        <small v-if="cut.fraction > 0">{{ t.keepInterval }} · {{ interval(cut.start, cut.end) }}</small>
        <small v-else>{{ t.none }}</small>
        <small>{{ pct(cut.fraction * meltFraction) }} {{ t.shareOfMelt }}</small>
      </div>
    </div>

    <div class="ingot-explorer__chart-key">
      <span>{{ t.resistivity }}</span>
      <span class="ingot-explorer__band-key">{{ t.inputBand }} · {{ interval(lower, upper) }}</span>
    </div>
    <svg class="ingot-explorer__plot" viewBox="0 0 448 186" role="img" :aria-label="t.resistivity + ' · ' + t.along">
      <rect :x="LEFT" :y="y(upper)" :width="RIGHT - LEFT" :height="y(lower) - y(upper)" class="ingot-explorer__band" />
      <g v-for="tick in verticalTicks" :key="tick">
        <line :x1="LEFT" :x2="RIGHT" :y1="y(tick)" :y2="y(tick)" class="ingot-explorer__grid" />
        <text :x="LEFT - 6" :y="y(tick) + 4" text-anchor="end">{{ pct(tick, 0) }}</text>
      </g>
      <path :d="`M ${LEFT} ${TOP} V ${BOTTOM} H ${RIGHT}`" class="ingot-explorer__axes" />
      <g v-for="tick in horizontalTicks" :key="tick">
        <line :x1="x(tick)" :x2="x(tick)" :y1="BOTTOM" :y2="BOTTOM + 4" class="ingot-explorer__axes" />
        <text :x="x(tick)" :y="BOTTOM + 19" text-anchor="middle">{{ pct(tick, 0) }}</text>
      </g>
      <g v-if="cut.fraction > 0">
        <line v-if="cut.start > 0" :x1="x(cut.start)" :x2="x(cut.start)" :y1="y(upper)" :y2="BOTTOM" class="ingot-explorer__cut" />
        <line v-if="cut.end < 1" :x1="x(cut.end)" :x2="x(cut.end)" :y1="y(lower)" :y2="BOTTOM" class="ingot-explorer__cut" />
      </g>
      <path :d="profile" class="ingot-explorer__curve" />
      <line :x1="x(position / 100)" :x2="x(position / 100)" :y1="y(sliceResistivity)" :y2="BOTTOM" class="ingot-explorer__guide" />
      <circle :cx="x(position / 100)" :cy="y(sliceResistivity)" r="4.5" class="ingot-explorer__point" />
    </svg>
    <p class="ingot-explorer__axis">{{ t.along }}</p>

    <div class="ingot-explorer__ends"><span>{{ t.head }}</span><span>{{ t.tail }}</span></div>
    <div class="ingot-explorer__strip" aria-hidden="true">
      <span :style="{ left: `${cut.start * 100}%`, width: `${cut.fraction * 100}%` }" />
    </div>
    <dl class="ingot-explorer__segments">
      <div><dt>{{ t.trimHead }}</dt><dd>{{ pct(cut.start) }}</dd></div>
      <div><dt>{{ t.keep }}</dt><dd>{{ pct(cut.fraction) }}</dd></div>
      <div><dt>{{ t.trimTail }}</dt><dd>{{ pct(1 - cut.end) }}</dd></div>
    </dl>

    <div class="ingot-explorer__slice">
      <label>
        <span>{{ t.slice }}</span>
        <output>{{ pct(position / 100, 0) }}</output>
        <input v-model.number="position" type="range" min="0" max="100" step="1" :aria-valuetext="pct(position / 100, 0)" />
      </label>
      <p>
        <strong>{{ pct(sliceResistivity) }}</strong> {{ t.ofTarget }}
        <span class="ingot-explorer__pass" :class="{ 'is-within': sliceInSpec }">
          {{ sliceInSpec ? t.inSpec : t.outOfSpec }}
        </span>
      </p>
      <p><strong>{{ number(sliceConcentration) }}×</strong> {{ t.vsHead }}</p>
    </div>

    <table class="ingot-explorer__table">
      <caption>{{ t.compare }}</caption>
      <thead>
        <tr><th scope="col">{{ t.dopant }}</th><th scope="col">{{ t.coefficient }}</th><th scope="col">{{ t.inSpec }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="entry in comparison" :key="entry.id" :class="{ 'is-active': selected === entry.id }">
          <th scope="row">{{ text(entry.label) }}</th>
          <td>{{ number(entry.k, 3) }}</td>
          <td>{{ pct(entry.fraction) }}</td>
        </tr>
      </tbody>
    </table>
    <p class="ingot-explorer__model">{{ t.model }}</p>
    <SourceNote :ids="SOURCE_IDS" :label="t.sources" />
  </section>
</template>

<style scoped>
.ingot-explorer {
  margin: 1.5rem 0;
  padding: clamp(0.75rem, 3vw, 1.2rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-variant-numeric: tabular-nums;
}
.ingot-explorer .ingot-explorer__title {
  margin: 0 0 0.9rem;
  font-size: 1.12rem;
  font-weight: 650;
}
.ingot-explorer__choices { display: flex; flex-wrap: wrap; gap: 0.45rem; }
.ingot-explorer__choices button {
  cursor: pointer;
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-size: 0.85rem;
}
.ingot-explorer__choices button[aria-pressed='true'] {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 650;
}
.ingot-explorer :is(button, input):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.ingot-explorer__inputs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: 0.65rem;
  margin: 0.85rem 0;
}
.ingot-explorer label {
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: start;
  gap: 0.25rem 0.4rem;
  font-size: 0.82rem;
  line-height: 1.35;
}
.ingot-explorer output { white-space: nowrap; font-weight: 650; }
.ingot-explorer input {
  cursor: pointer;
  grid-column: 1 / -1;
  width: 100%;
  accent-color: var(--vp-c-brand-1);
}
.ingot-explorer__result {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.2rem 0.85rem;
  padding: 0.55rem 0.75rem;
  border-left: 3px solid var(--vp-c-green-1);
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
  font-weight: 600;
}
.ingot-explorer__result > strong { font-size: 1.75rem; line-height: 1.1; }
.ingot-explorer__result small { display: block; color: var(--vp-c-text-2); font-weight: normal; }
.ingot-explorer__chart-key,
.ingot-explorer__ends {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.1rem 0.5rem;
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
}
.ingot-explorer__chart-key { margin-top: 1rem; }
.ingot-explorer__band-key::before {
  content: '';
  display: inline-block;
  width: 0.75em;
  height: 0.75em;
  margin-inline-end: 0.35em;
  border: 1px solid var(--vp-c-green-1);
  border-radius: 2px;
  background: var(--vp-c-green-soft);
}
.ingot-explorer__plot { display: block; width: 100%; height: auto; }
.ingot-explorer__plot text { fill: var(--vp-c-text-1); font-size: 12px; }
.ingot-explorer__grid { stroke: var(--vp-c-divider); }
.ingot-explorer__axes { fill: none; stroke: var(--vp-c-text-3); }
.ingot-explorer__band { fill: var(--vp-c-green-soft); stroke: var(--vp-c-green-1); stroke-dasharray: 3 4; }
.ingot-explorer__curve { fill: none; stroke: var(--vp-c-brand-1); stroke-width: 2.5; }
.ingot-explorer__cut { stroke: var(--vp-c-green-1); stroke-dasharray: 3 4; }
.ingot-explorer__guide { stroke: var(--vp-c-brand-1); stroke-dasharray: 3 4; }
.ingot-explorer__point { fill: var(--vp-c-bg); stroke: var(--vp-c-brand-1); stroke-width: 2.5; }
.ingot-explorer .ingot-explorer__axis { margin: 0 0 0.55rem; text-align: center; font-size: 0.78rem; }
.ingot-explorer__ends,
.ingot-explorer__strip { margin-inline: 10.7% 5.8%; }
.ingot-explorer__strip {
  position: relative;
  height: 0.85rem;
  border-radius: 3px;
  overflow: hidden;
  background: var(--vp-c-default-soft);
}
.ingot-explorer__strip > span { position: absolute; inset-block: 0; background: var(--vp-c-green-1); }
.ingot-explorer__segments {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.3rem;
  margin: 0.4rem 0 0.8rem;
  text-align: center;
  font-size: 0.78rem;
  line-height: 1.4;
}
.ingot-explorer__segments dt { color: var(--vp-c-text-2); }
.ingot-explorer__segments dd { margin: 0; font-weight: 650; }
.ingot-explorer__slice {
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 0.7rem 0;
}
.ingot-explorer__slice p { margin: 0.15rem 0 0; font-size: 0.8rem; line-height: 1.5; }
.ingot-explorer__pass {
  display: inline-block;
  margin-inline-start: 0.35rem;
  padding: 0.05rem 0.35rem;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
}
.ingot-explorer__pass.is-within { color: var(--vp-c-green-1); background: var(--vp-c-green-soft); }
.ingot-explorer .ingot-explorer__table {
  display: table;
  width: 100%;
  margin: 0.8rem 0;
  font-size: 0.82rem;
}
.ingot-explorer__table caption { caption-side: top; text-align: left; font-weight: 600; }
.ingot-explorer__table :is(td, th) { padding: 0.35rem 0.45rem; white-space: normal; }
.ingot-explorer__table :is(td, thead th):not(:first-child) { text-align: right; }
.ingot-explorer__table tr.is-active > * { background: var(--vp-c-brand-soft); }
.ingot-explorer .ingot-explorer__model {
  margin: 0.7rem 0 0.2rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}
@media (max-width: 480px) {
  .ingot-explorer__plot text { font-size: 14px; }
}
</style>
