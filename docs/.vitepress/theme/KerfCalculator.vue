<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { useIsEnglish } from './locale'
import { sliceIngot } from './kerf-model'

const isEnglish = useIsEnglish()
const lengthMm = 1000
const detailUm = 1250
const thickness = ref(180)
const kerf = ref(50)
const result = computed(() => sliceIngot(lengthMm, 0, thickness.value, kerf.value))
const cuts = computed(() => {
  const { pitch } = result.value
  const count = Math.ceil(detailUm / pitch)
  return Array.from({ length: count }, (_, index) => {
    const start = (count - index - 1) * pitch
    return { start, end: start + thickness.value, next: start + pitch }
  })
})
const waferShare = computed(() => 100 * result.value.budget.wafer / result.value.length)
const kerfShare = computed(() => 100 * result.value.budget.kerf / result.value.length)
const clipId = useId()
const hatchId = useId()
const bodyId = useId()
const faceId = useId()
const scaleTicks = Array.from({ length: 6 }, (_, index) => index * detailUm / 5)

const t = computed(() => isEnglish.value
  ? {
      title: 'Wafers per ingot',
      length: 'for slicing',
      thickness: 'Wafer thickness',
      kerf: 'Kerf width',
      count: 'whole wafers',
      detail: 'Cut detail',
      material: 'Silicon in wafers',
      loss: 'Saw loss',
      note: 'Illustrative geometry before finishing.',
    }
  : {
      title: 'Wafers por lingote',
      length: 'para fatiar',
      thickness: 'Espessura do wafer',
      kerf: 'Largura do kerf',
      count: 'wafers inteiros',
      detail: 'Detalhe do corte',
      material: 'Silício nos wafers',
      loss: 'Perda na serra',
      note: 'Estimativa geométrica antes do acabamento.',
    })

function num(value: number, digits = 0) {
  return value.toLocaleString(isEnglish.value ? 'en-GB' : 'pt-BR', { maximumFractionDigits: digits })
}

function percent(value: number) {
  return num(value, 1) + (isEnglish.value ? '%' : ' %')
}

// Keep a fixed axial scale so thicker wafers occupy more of the same window.
function x(um: number) {
  return 26 + um * 470 / detailUm
}

function cylinderSide(start: number, end: number) {
  return `M ${x(start)} 30 H ${x(end)} A 15 36 0 0 0 ${x(end)} 102 H ${x(start)} Z`
}

function gapVolume(start: number, end: number) {
  return `M ${x(start)} 30 H ${x(end)} A 15 36 0 0 0 ${x(end)} 102 H ${x(start)} A 15 36 0 0 1 ${x(start)} 30 Z`
}
</script>

<template>
  <section id="wafers-per-ingot" class="kerf-calc" :aria-label="t.title">
    <header class="kerf-calc__header">
      <p>{{ t.title }}</p>
      <span>{{ num(lengthMm / 1000) }} m {{ t.length }}</span>
    </header>

    <div class="kerf-calc__visual">
      <div class="kerf-calc__count" aria-live="polite">
        <strong>{{ num(result.wafers) }}</strong>
        <span>{{ t.count }}</span>
      </div>

      <figure>
        <svg viewBox="0 0 512 124" aria-hidden="true">
          <defs>
            <clipPath :id="clipId">
              <path d="M 0 28 H 496 L 492 42 L 497 56 L 492 72 L 497 88 L 493 104 H 0 Z" />
            </clipPath>
            <pattern :id="hatchId" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(29)">
              <path d="M 0 0 V 6" class="kerf-calc__hatch" />
            </pattern>
            <linearGradient :id="bodyId" x2="0%" y2="100%">
              <stop class="kerf-calc__edge-light" />
              <stop offset="0.34" class="kerf-calc__body-light" />
              <stop offset="0.7" class="kerf-calc__body-mid" />
              <stop offset="1" class="kerf-calc__body-shadow" />
            </linearGradient>
            <linearGradient :id="faceId" x2="0%" y2="100%">
              <stop class="kerf-calc__edge-light" />
              <stop offset="0.55" class="kerf-calc__face-mid" />
              <stop offset="1" class="kerf-calc__face-bottom" />
            </linearGradient>
          </defs>

          <path :d="'M 26 19 V 11 H ' + x(thickness) + ' V 19'" class="kerf-calc__dimension kerf-calc__dimension--wafer" />
          <path
            v-if="kerf"
            :d="'M ' + x(thickness) + ' 20 V 12 H ' + x(result.pitch) + ' V 20'"
            class="kerf-calc__dimension kerf-calc__dimension--kerf"
          />

          <g :clip-path="'url(#' + clipId + ')'">
            <g v-for="cut in cuts" :key="cut.start">
              <template v-if="kerf">
                <path :d="gapVolume(cut.end, cut.next)" class="kerf-calc__gap" />
                <path :d="gapVolume(cut.end, cut.next)" :fill="'url(#' + hatchId + ')'" />
              </template>
              <path :d="cylinderSide(cut.start, cut.end)" :fill="'url(#' + bodyId + ')'" class="kerf-calc__slice" />
              <ellipse :cx="x(cut.start)" cy="66" rx="15" ry="36" :fill="'url(#' + faceId + ')'" class="kerf-calc__face" />
            </g>
          </g>
          <g class="kerf-calc__ruler">
            <path d="M 26 115 H 496" />
            <path v-for="tick in scaleTicks" :key="tick" :d="'M ' + x(tick) + ' 111 V 119'" />
          </g>
        </svg>
        <figcaption>{{ t.detail }} · {{ num(detailUm / 1000, 2) }} mm</figcaption>
      </figure>

      <div class="kerf-calc__bar" aria-hidden="true">
        <span :style="{ width: waferShare + '%' }" />
        <span :style="{ width: kerfShare + '%' }" />
      </div>
      <div class="kerf-calc__legend">
        <span><i aria-hidden="true" />{{ percent(waferShare) }} {{ t.material }}</span>
        <span><i aria-hidden="true" />{{ percent(kerfShare) }} {{ t.loss }}</span>
      </div>
    </div>

    <div class="kerf-calc__controls">
      <label>
        <span>{{ t.thickness }}</span>
        <b>{{ num(thickness) }} µm</b>
        <input
          v-model.number="thickness" type="range" min="100" max="900" step="5"
          :aria-label="t.thickness" :aria-valuetext="num(thickness) + ' µm'"
        />
      </label>
      <label>
        <span>{{ t.kerf }}</span>
        <b>{{ num(kerf) }} µm</b>
        <input
          v-model.number="kerf" type="range" min="0" max="350" step="5"
          :aria-label="t.kerf" :aria-valuetext="num(kerf) + ' µm'"
        />
      </label>
    </div>
    <p class="kerf-calc__note">{{ t.note }}</p>
  </section>
</template>

<style scoped>
.kerf-calc {
  --wafer-ink: var(--vp-c-brand-1);
  --kerf-ink: var(--vp-c-warning-1);
  margin: 1.25rem 0;
  padding: clamp(0.7rem, 3vw, 1.05rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  scroll-margin-top: calc(var(--vp-nav-height) + 4rem);
}
.kerf-calc__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.15rem 0.5rem;
  margin-bottom: 0.65rem;
}
.kerf-calc__header p { margin: 0; font-size: 1.05rem; font-weight: 650; }
.kerf-calc__header span { font-size: 0.8rem; color: var(--vp-c-text-2); }
.kerf-calc__visual {
  padding: clamp(0.65rem, 3vw, 1rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
}
.kerf-calc__count {
  display: flex;
  justify-content: center;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.15rem 0.5rem;
  font-size: 0.9rem;
}
.kerf-calc__count strong { font-size: clamp(1.8rem, 7vw, 2.65rem); line-height: 1; font-variant-numeric: tabular-nums; }
.kerf-calc figure { margin: 0.6rem 0 0.7rem; text-align: center; }
.kerf-calc figure svg { display: block; width: 100%; height: auto; }
.kerf-calc figcaption { color: var(--vp-c-text-2); font-size: 0.76rem; }
.kerf-calc__gap { fill: var(--vp-c-warning-soft); stroke: var(--kerf-ink); stroke-width: 0.6; }
.kerf-calc__hatch { stroke: var(--kerf-ink); stroke-width: 1.25; stroke-opacity: 0.8; }
.kerf-calc__slice { stroke: var(--wafer-ink); stroke-width: 0.7; }
.kerf-calc__face { stroke: var(--vp-c-bg-soft); stroke-opacity: 0.8; stroke-width: 0.9; }
.kerf-calc__edge-light { stop-color: color-mix(in srgb, var(--wafer-ink), white 72%); }
.kerf-calc__body-light { stop-color: color-mix(in srgb, var(--wafer-ink), white 35%); }
.kerf-calc__body-mid { stop-color: var(--wafer-ink); }
.kerf-calc__body-shadow { stop-color: color-mix(in srgb, var(--wafer-ink), #111928 44%); }
.kerf-calc__face-mid { stop-color: color-mix(in srgb, var(--wafer-ink), white 25%); }
.kerf-calc__face-bottom { stop-color: color-mix(in srgb, var(--wafer-ink), #111928 24%); }
.kerf-calc__dimension { fill: none; stroke-width: 1.6; vector-effect: non-scaling-stroke; }
.kerf-calc__dimension--wafer { stroke: var(--wafer-ink); }
.kerf-calc__dimension--kerf { stroke: var(--kerf-ink); }
.kerf-calc__ruler { fill: none; stroke: var(--vp-c-text-3); stroke-width: 1; }
.kerf-calc__bar {
  display: flex;
  height: 0.85rem;
  background: var(--vp-c-default-soft);
  border-radius: 3px;
  overflow: hidden;
}
.kerf-calc__bar span:first-child,
.kerf-calc__legend span:first-child i { background: var(--wafer-ink); }
.kerf-calc__bar span:last-child,
.kerf-calc__legend span:last-child i {
  background: repeating-linear-gradient(120deg, var(--kerf-ink) 0 2px, var(--vp-c-warning-soft) 2px 5px);
}
.kerf-calc__legend {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.15rem 1rem;
  margin-top: 0.25rem;
  font-size: 0.78rem;
  line-height: 1.4;
}
.kerf-calc__legend i {
  display: inline-block;
  width: 0.65em;
  height: 0.65em;
  margin-inline-end: 0.35em;
  border-radius: 2px;
}
.kerf-calc__controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: 0.7rem 1rem;
  margin-top: 0.9rem;
}
.kerf-calc label {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.25rem 0.5rem;
  align-items: center;
  font-size: 0.84rem;
  line-height: 1.35;
}
.kerf-calc label b { white-space: nowrap; }
.kerf-calc input {
  grid-column: 1 / -1;
  width: 100%;
  margin: 0;
  cursor: pointer;
  accent-color: var(--wafer-ink);
}
.kerf-calc label:last-child input { accent-color: var(--kerf-ink); }
.kerf-calc input:focus-visible { outline: 2px solid var(--wafer-ink); outline-offset: 3px; }
.kerf-calc .kerf-calc__note { margin: 0.6rem 0 0; color: var(--vp-c-text-2); font-size: 0.75rem; }
</style>
