<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { Chart as ChartInstance } from 'chart.js/auto'
import { useIsEnglish } from './locale'
import {
  USGS_SILICON_PRODUCERS,
  USGS_SILICON_PRODUCT_NAMES,
  USGS_SILICON_YEARS,
} from './usgs-silicon'
import type { UsgsSiliconProduct } from './usgs-silicon'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isEnglish = useIsEnglish()

/** Which product the chart is showing; the table has its own product selector. */
const product = ref<UsgsSiliconProduct>('metal')
const logScale = ref(false)
let chart: ChartInstance | undefined

function productName(id: UsgsSiliconProduct) {
  const names = USGS_SILICON_PRODUCT_NAMES[id]
  return isEnglish.value ? names.en : names.pt
}

function datasets() {
  return USGS_SILICON_PRODUCERS.map((producer) => ({
    label: `${isEnglish.value ? producer.en : producer.pt} (kt Si)`,
    data: producer[product.value],
    borderColor: producer.color,
    backgroundColor: producer.fill ? 'rgba(43, 108, 176, 0.15)' : 'transparent',
    borderDash: producer.total ? [6, 4] : undefined,
    pointBackgroundColor: producer.color,
    pointHoverRadius: 6,
    tension: 0.2,
    fill: !!producer.fill,
  }))
}

function chartTitle() {
  return isEnglish.value
    ? `${productName(product.value)} (thousand tonnes of silicon)`
    : `${productName(product.value)} (milhares de toneladas de silício)`
}

onMounted(async () => {
  if (!canvasRef.value) return
  const { Chart } = await import('chart.js/auto')

  if (!canvasRef.value) return
  chart = new Chart(canvasRef.value, {
    type: 'line',
    data: {
      labels: USGS_SILICON_YEARS.map(String),
      datasets: datasets(),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : {},
      locale: isEnglish.value ? 'en-US' : 'pt-BR',
      interaction: { mode: 'nearest', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 20 } },
        title: { display: true, text: productName(product.value) },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: 'kt Si' },
        },
      },
    },
  })
})

onBeforeUnmount(() => chart?.destroy())

watch(product, () => {
  if (!chart) return
  chart.data.datasets = datasets()
  const title = chart.options.plugins?.title
  if (title) title.text = productName(product.value)
  chart.update()
})

watch(logScale, (enabled) => {
  if (!chart) return
  const y = (chart.options.scales as Record<string, Record<string, unknown>>).y
  y.type = enabled ? 'logarithmic' : 'linear'
  y.beginAtZero = !enabled
  y.min = undefined
  chart.update()
})
</script>

<template>
  <div class="chart-panel">
    <p class="chart-controls">
      <button type="button" @click="product = product === 'metal' ? 'ferro' : 'metal'">
        {{ isEnglish
          ? (product === 'metal' ? 'Show ferrosilicon' : 'Show silicon metal')
          : (product === 'metal' ? 'Ver ferrossilício' : 'Ver silício metálico') }}
      </button>
      <button type="button" @click="logScale = !logScale">
        {{ logScale
          ? (isEnglish ? 'Linear scale' : 'Escala linear')
          : (isEnglish ? 'Logarithmic scale' : 'Escala logarítmica') }}
      </button>
    </p>
    <div class="production-plot">
      <canvas
        ref="canvasRef"
        role="img"
        :aria-label="chartTitle()"
      />
    </div>
    <p class="chart-caption">
      {{ isEnglish
        ? 'Use the linear scale to compare amounts. On the logarithmic scale, equal vertical distances represent equal ratios.'
        : 'Use a escala linear para comparar quantidades. Na escala logarítmica, distâncias verticais iguais representam razões iguais.' }}
      <a :href="withBase('/data/usgs-silicon.csv')" download>
        {{ isEnglish ? 'Download both products (CSV)' : 'Baixar os dois produtos (CSV)' }}
      </a>
    </p>
  </div>
</template>

<style scoped>
.production-plot {
  position: relative;
  height: 360px;
  background: white;
  border-radius: 6px;
}

.chart-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
  margin: 0 0 0.5rem;
}

.chart-controls button {
  padding: 0.3rem 0.7rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  font-size: 0.8rem;
}

.chart-controls button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.chart-caption {
  margin: 0.75rem 0 0;
  color: var(--vp-c-text-2);
}
</style>
