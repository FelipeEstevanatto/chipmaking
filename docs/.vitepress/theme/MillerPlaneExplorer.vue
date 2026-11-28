<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIsEnglish } from './locale'
import Cite from './Cite.vue'
import {
  CUBE_EDGES,
  CUBE_VERTICES,
  PLANES,
  planePolygon,
  polygonPath,
  project,
} from './miller-planes'

/**
 * The three plane families that matter to a wafer, drawn through the centre of the unit cell.
 *
 * The cube is an isometric projection; the plane is the intersection of `h x + k y + l z = (h+k+l)/2`
 * with the cell, sorted around its centroid. The spacing is the cubic `d = a / sqrt(h²+k²+l²)`, with
 * `a` read from the same Si structure the crystal viewer uses.
 *
 * Used inside `<ClientOnly>`; its class sits on the glossary audit's ignore list.
 */

const isEnglish = useIsEnglish()
const selected = ref(0)
const plane = computed(() => PLANES[selected.value])
const polygon = computed(() => polygonPath(planePolygon(plane.value)))
const planeLabel = computed(() => (isEnglish.value ? plane.value.labelEn : plane.value.labelPt))

const cubePath = CUBE_EDGES.map(([a, b]) => {
  const [x1, y1] = project(a)
  const [x2, y2] = project(b)
  return `M ${x1.toFixed(2)},${y1.toFixed(2)} L ${x2.toFixed(2)},${y2.toFixed(2)}`
}).join(' ')

const vertices = CUBE_VERTICES.map((vertex) => {
  const [x, y] = project(vertex)
  return { x, y }
})

const axis = {
  a: project([1.25, 0, 0]),
  b: project([0, 1.25, 0]),
  c: project([0, 0, 1.25]),
}

function num(value: number, digits: number): string {
  const text = value.toFixed(digits)
  return isEnglish.value ? text : text.replace('.', ',')
}

const t = computed(() =>
  isEnglish.value
    ? {
        title: 'Miller plane explorer',
        planes: 'Plane family',
        spacing: 'Plane spacing',
        angle: 'Angle to <100>',
        note:
          'Schematic; the plane passes through the centre of the cell. d is the spacing between equivalent planes in the cubic lattice, from a = 5.431 Å. The diamond lattice is not drawn atom by atom here; the viewer in the element chapter does that.',
        source: 'Source',
      }
    : {
        title: 'Explorador de planos de Miller',
        planes: 'Família de planos',
        spacing: 'Espaçamento entre planos',
        angle: 'Ângulo com <100>',
        note:
          'Esquema; o plano passa pelo centro da célula. d é o espaçamento entre planos equivalentes na rede cúbica, a partir de a = 5,431 Å. A rede de diamante não é desenhada átomo a átomo aqui; o visualizador do capítulo do elemento faz isso.',
        source: 'Fonte',
      },
)
</script>

<template>
  <div class="miller-plane" role="group" :aria-label="t.title">
    <p class="miller-plane__title">{{ t.title }}</p>

    <div class="miller-plane__row" role="group" :aria-label="t.planes">
      <button
        v-for="(item, i) in PLANES"
        :key="item.id"
        type="button"
        :aria-pressed="selected === i"
        :class="['miller-plane__choice', { 'is-active': selected === i }]"
        @click="selected = i"
      >
        {{ isEnglish ? item.labelEn : item.labelPt }}
      </button>
    </div>

    <svg class="miller-plane__drawing" viewBox="0 0 300 260" role="img" :aria-label="planeLabel">
      <path :d="cubePath" class="miller-plane__cube" />
      <path :d="polygon" class="miller-plane__face" fill="var(--vp-c-brand-1)" fill-opacity="0.22" />
      <circle v-for="(v, i) in vertices" :key="i" :cx="v.x" :cy="v.y" r="3" class="miller-plane__atom" />
      <text :x="axis.a[0]" :y="axis.a[1]" class="miller-plane__axis">a</text>
      <text :x="axis.b[0]" :y="axis.b[1]" class="miller-plane__axis">b</text>
      <text :x="axis.c[0]" :y="axis.c[1]" class="miller-plane__axis">c</text>
    </svg>

    <dl class="miller-plane__facts" aria-live="polite">
      <div>
        <dt>{{ t.spacing }}</dt>
        <dd>{{ num(plane.spacing, 3) }} Å</dd>
      </div>
      <div>
        <dt>{{ t.angle }}</dt>
        <dd>{{ num(plane.angle, 1) }}°</dd>
      </div>
    </dl>

    <p class="miller-plane__note">
      {{ t.note }}
      <span class="miller-plane__source">{{ t.source }}:</span>
      <Cite id="elem-ioffe" />
    </p>
  </div>
</template>

<style scoped>
.miller-plane {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.miller-plane__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.miller-plane__row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.6rem;
}
.miller-plane__choice {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  cursor: pointer;
}
.miller-plane__choice.is-active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.miller-plane__choice:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.miller-plane__drawing {
  display: block;
  width: 100%;
  max-width: 300px;
  height: auto;
  margin: 0.25rem 0 0.5rem;
}
.miller-plane__cube {
  fill: none;
  stroke: var(--vp-c-text-3);
  stroke-width: 1.4;
}
.miller-plane__face {
  stroke: var(--vp-c-brand-1);
  stroke-width: 2;
}
.miller-plane__atom {
  fill: var(--vp-c-text-2);
}
.miller-plane__axis {
  font-size: 12px;
  fill: var(--vp-c-text-2);
}
.miller-plane__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  margin: 0.5rem 0 0.4rem;
}
.miller-plane__facts div {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}
.miller-plane__facts dt {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.miller-plane__facts dd {
  margin: 0;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.miller-plane__note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
.miller-plane__source {
  margin-left: 0.25rem;
}
</style>
