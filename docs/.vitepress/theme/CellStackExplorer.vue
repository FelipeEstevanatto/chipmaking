<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'
import { CELL_LAYERS } from './cell-layers'

/**
 * The finished cell as a layer stack: pick a layer and read what it does and which step made it.
 *
 * The data lives in `cell-layers.ts`; the heights are relative, not physical. The full cross-section
 * is the drawing above the explorer, so this component is an index, not a second diagram.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const isEnglish = useIsEnglish()
const selected = ref(2)
const layer = computed(() => CELL_LAYERS[selected.value])

const label = (item: (typeof CELL_LAYERS)[number]) => (isEnglish.value ? item.labelEn : item.labelPt)
const role = (item: (typeof CELL_LAYERS)[number]) => (isEnglish.value ? item.roleEn : item.rolePt)
const step = (item: (typeof CELL_LAYERS)[number]) => (isEnglish.value ? item.stepEn : item.stepPt)

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Layers of a p-type Al-BSF cell',
        light: 'light',
        layers: 'Layers',
        step: 'Made in',
        note:
          'Simplified cross-section, not to scale: the emitter is about 0.5 µm and the base about 200 µm. The full drawing is above.',
        source: 'Source',
      }
    : {
        title: 'Camadas de uma célula Al-BSF tipo p',
        light: 'luz',
        layers: 'Camadas',
        step: 'Feita em',
        note:
          'Corte simplificado, fora de escala: o emissor tem cerca de 0,5 µm e a base, cerca de 200 µm. O desenho completo está acima.',
        source: 'Fonte',
      },
)
</script>

<template>
  <div class="cell-stack" role="group" :aria-label="t.title">
    <p class="cell-stack__title">{{ t.title }}</p>

    <div class="cell-stack__grid">
      <div class="cell-stack__diagram" aria-hidden="true">
        <span class="cell-stack__light">{{ t.light }}</span>
        <div class="cell-stack__stack">
          <div
            v-for="(item, i) in CELL_LAYERS"
            :key="item.id"
            :class="['cell-stack__band', { 'is-active': selected === i }]"
            :style="{ backgroundColor: item.color, flexGrow: item.height }"
          />
        </div>
      </div>

      <div class="cell-stack__list" role="group" :aria-label="t.layers">
        <button
          v-for="(item, i) in CELL_LAYERS"
          :key="item.id"
          type="button"
          :aria-pressed="selected === i"
          :class="['cell-stack__choice', { 'is-active': selected === i }]"
          @click="selected = i"
        >
          {{ label(item) }}
        </button>
      </div>
    </div>

    <div class="cell-stack__panel" aria-live="polite">
      <p class="cell-stack__name">{{ label(layer) }}</p>
      <p class="cell-stack__role">{{ role(layer) }}</p>
      <p class="cell-stack__step">{{ t.step }}: <strong>{{ step(layer) }}</strong></p>
    </div>

    <p class="cell-stack__note">
      {{ t.note }}
      <span class="cell-stack__source">{{ t.source }}:</span>
      <Cite id="saimm" />
    </p>
  </div>
</template>

<style scoped>
.cell-stack {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.cell-stack__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.cell-stack__grid {
  display: grid;
  grid-template-columns: minmax(10rem, 14rem) 1fr;
  gap: 1rem;
  align-items: start;
}
.cell-stack__diagram {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.cell-stack__light {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  text-align: center;
}
.cell-stack__stack {
  display: flex;
  flex-direction: column;
  height: 260px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  overflow: hidden;
}
.cell-stack__band {
  min-height: 10px;
  transition: box-shadow 0.15s ease;
}
.cell-stack__band.is-active {
  box-shadow: inset 0 0 0 3px var(--vp-c-brand-1);
}
.cell-stack__list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.cell-stack__choice {
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  text-align: left;
  cursor: pointer;
}
.cell-stack__choice.is-active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.cell-stack__choice:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.cell-stack__panel {
  margin-top: 0.75rem;
  padding-top: 0.6rem;
  border-top: 1px solid var(--vp-c-divider);
}
.cell-stack__name {
  margin: 0 0 0.25rem;
  font-weight: 600;
}
.cell-stack__role {
  margin: 0 0 0.35rem;
  font-size: 0.9rem;
}
.cell-stack__step {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.cell-stack__note {
  margin: 0.7rem 0 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.cell-stack__source {
  margin-left: 0.25rem;
}
@media (max-width: 560px) {
  .cell-stack__grid {
    grid-template-columns: 1fr;
  }
  .cell-stack__stack {
    height: 200px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cell-stack__band {
    transition: none;
  }
}
</style>
