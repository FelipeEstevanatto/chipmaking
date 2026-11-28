<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'
import {
  edgeInfo,
  flatLine,
  flatOutline,
  type Doping,
  type Orientation,
  type WaferDiameter,
} from './wafer-edge'

/**
 * The wafer edge as a lookup tool: choose diameter, type and orientation and see the flats or the
 * notch that encode them. The flat angles come from wafer-edge.ts.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const isEnglish = useIsEnglish()
const diameter = ref<WaferDiameter>(150)
const doping = ref<Doping>('P')
const orientation = ref<Orientation>('<111>')

const info = computed(() => edgeInfo(diameter.value, doping.value, orientation.value))
const infoLabel = computed(() => (isEnglish.value ? info.value.labelEn : info.value.labelPt))
const secondaryScreen = computed(() =>
  info.value.secondary === null ? null : (90 + info.value.secondary) % 360,
)
const flats = computed<Array<[number, number]>>(() => {
  if (info.value.kind !== 'flat') return []
  const list: Array<[number, number]> = [[90, 24]]
  if (secondaryScreen.value !== null) list.push([secondaryScreen.value, 13])
  return list
})
const outline = computed(() => flatOutline(140, 130, 100, flats.value))
const primaryLine = computed(() => flatLine(140, 130, 100, 90, 24))
const secondaryLine = computed(() =>
  secondaryScreen.value === null ? '' : flatLine(140, 130, 100, secondaryScreen.value, 13),
)

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Wafer edge decoder',
        diameter: 'Diameter',
        doping: 'Doping',
        orientation: 'Orientation',
        primary: 'primary flat',
        secondary: 'secondary flat',
        notch: 'notch (exaggerated)',
        note:
          'Edge patterns follow SEMI M1. The notch is enlarged for visibility.',
        source: 'Source',
      }
    : {
        title: 'Decodificador da borda do wafer',
        diameter: 'Diâmetro',
        doping: 'Dopagem',
        orientation: 'Orientação',
        primary: 'flat primário',
        secondary: 'flat secundário',
        notch: 'entalhe (exagerado)',
        note:
          'Os padrões de borda seguem a SEMI M1. O entalhe foi ampliado para ficar visível.',
        source: 'Fonte',
      },
)

function chooseDiameter(value: WaferDiameter) {
  diameter.value = value
}
</script>

<template>
  <div class="wafer-edge" role="group" :aria-label="t.title">
    <p class="wafer-edge__title">{{ t.title }}</p>

    <div class="wafer-edge__row" role="group" :aria-label="t.diameter">
      <button
        v-for="d in ([150, 200, 300] as WaferDiameter[])"
        :key="d"
        type="button"
        :aria-pressed="diameter === d"
        :class="['wafer-edge__choice', { 'is-active': diameter === d }]"
        @click="chooseDiameter(d)"
      >
        {{ d }} mm
      </button>
    </div>

    <template v-if="diameter === 150">
      <div class="wafer-edge__row" role="group" :aria-label="t.doping">
        <button
          v-for="p in (['P', 'N'] as Doping[])"
          :key="p"
          type="button"
          :aria-pressed="doping === p"
          :class="['wafer-edge__choice', { 'is-active': doping === p }]"
          @click="doping = p"
        >
          {{ p }}
        </button>
      </div>
      <div class="wafer-edge__row" role="group" :aria-label="t.orientation">
        <button
          v-for="o in (['<111>', '<100>'] as Orientation[])"
          :key="o"
          type="button"
          :aria-pressed="orientation === o"
          :class="['wafer-edge__choice', { 'is-active': orientation === o }]"
          @click="orientation = o"
        >
          {{ o }}
        </button>
      </div>
    </template>

    <svg class="wafer-edge__drawing" viewBox="0 0 280 290" role="img" :aria-label="infoLabel">
      <template v-if="info.kind === 'flat'">
        <path :d="outline" class="wafer-edge__wafer" />
        <path :d="primaryLine" class="wafer-edge__primary" />
        <path v-if="secondaryLine" :d="secondaryLine" class="wafer-edge__secondary" />
        <text x="140" y="270" text-anchor="middle" class="wafer-edge__label">{{ t.primary }}</text>
        <text v-if="secondaryLine" x="140" y="286" text-anchor="middle" class="wafer-edge__label">{{ t.secondary }}</text>
      </template>
      <template v-else>
        <path d="M 156,228.71 A 100,100 0 1 0 124,228.71 L 140,212.71 Z" class="wafer-edge__wafer" />
        <text x="140" y="270" text-anchor="middle" class="wafer-edge__label">{{ t.notch }}</text>
      </template>
    </svg>

    <p class="wafer-edge__result" aria-live="polite">
      <strong>{{ infoLabel }}</strong>
    </p>
    <p class="wafer-edge__note-line">{{ isEnglish ? info.noteEn : info.notePt }}</p>
    <p class="wafer-edge__note">
      {{ t.note }}
      <span class="wafer-edge__source">{{ t.source }}:</span>
      <Cite id="semi-m1" />
    </p>
  </div>
</template>

<style scoped>
.wafer-edge {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.wafer-edge__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.wafer-edge__row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.55rem;
}
.wafer-edge__choice {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  cursor: pointer;
}
.wafer-edge__choice.is-active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.wafer-edge__choice:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.wafer-edge__drawing {
  display: block;
  width: 100%;
  max-width: 280px;
  height: auto;
  margin: 0.25rem 0 0.5rem;
}
.wafer-edge__wafer {
  fill: #edf2f7;
  stroke: #2d3748;
  stroke-width: 2;
}
.wafer-edge__primary {
  fill: none;
  stroke: #c05621;
  stroke-width: 6;
  stroke-linecap: round;
}
.wafer-edge__secondary {
  fill: none;
  stroke: #2b6cb0;
  stroke-width: 6;
  stroke-linecap: round;
}
.wafer-edge__label {
  font-size: 12px;
  fill: var(--vp-c-text-2);
}
.wafer-edge__result {
  margin: 0.35rem 0 0.25rem;
}
.wafer-edge__note-line {
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
.wafer-edge__note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.wafer-edge__source {
  margin-left: 0.25rem;
}
</style>
