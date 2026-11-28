<script setup lang="ts">
import { computed } from 'vue'
import Cite from './Cite.vue'
import { useIsEnglish } from './locale'

const isEnglish = useIsEnglish()
const labels = computed(() => isEnglish.value
  ? {
      caption: 'Routes from quartz to crystalline silicon solar cells',
      quartz: 'Quartz',
      reduction: 'Carbothermal reduction',
      temperature: 'About 2,000 °C',
      purity: '98.5% to 99.5% Si',
      chemical: 'Chemical route',
      chlorination: 'Chlorination and distillation',
      polysilicon: 'Polysilicon',
      metallurgical: 'Metallurgical route',
      refining: 'Chlorine-free refining',
      umg: 'Solar grade (UMG)',
      ingot: 'Ingot and slicing',
      wafers: 'Monocrystalline or multicrystalline wafers',
      cells: 'Crystalline silicon solar cells',
    }
  : {
      caption: 'Rotas do quartzo às células solares de silício cristalino',
      quartz: 'Quartzo',
      reduction: 'Redução carbotérmica',
      temperature: 'Cerca de 2.000 °C',
      purity: '98,5 a 99,5 % de Si',
      chemical: 'Rota química',
      chlorination: 'Cloração e destilação',
      polysilicon: 'Polissilício',
      metallurgical: 'Rota metalúrgica',
      refining: 'Refino sem cloro',
      umg: 'Grau solar (UMG)',
      ingot: 'Lingote e fatiamento',
      wafers: 'Wafers monocristalinos ou multicristalinos',
      cells: 'Células solares de silício cristalino',
    })
</script>

<template>
  <figure class="polysilicon-routes">
    <figcaption>{{ labels.caption }}</figcaption>
    <ol class="route">
      <li>{{ labels.quartz }}</li>
      <li>
        {{ labels.reduction }}
        <span class="detail">{{ labels.temperature }} <Cite id="csiro" /></span>
      </li>
      <li>
        MG-Si
        <span class="detail">{{ labels.purity }} <Cite id="saimm" /></span>
      </li>
      <li class="fork">
        <ul class="branches">
          <li>
            <ol class="route branch chemical">
              <li>{{ labels.chemical }}<span class="detail">{{ labels.chlorination }}</span></li>
              <li>{{ labels.polysilicon }}</li>
            </ol>
          </li>
          <li>
            <ol class="route branch metallurgical">
              <li>{{ labels.metallurgical }}<span class="detail">{{ labels.refining }}</span></li>
              <li>{{ labels.umg }}</li>
            </ol>
          </li>
        </ul>
      </li>
      <li>{{ labels.ingot }}</li>
      <li>{{ labels.wafers }}</li>
      <li>{{ labels.cells }}</li>
    </ol>
  </figure>
</template>

<style scoped>
.polysilicon-routes {
  margin: 1.5rem auto;
  max-width: 34rem;
  text-align: center;
  font-size: 0.9rem;
}
.polysilicon-routes figcaption {
  margin-bottom: 0.6rem;
  color: var(--vp-c-text-2);
}
.polysilicon-routes :is(.route, .branches) {
  list-style: none;
  padding: 0;
  margin: 0;
}
.route {
  display: grid;
  gap: 0.85rem;
}
.polysilicon-routes li {
  position: relative;
  margin: 0;
}
.route > li:not(.fork) {
  display: grid;
  align-content: center;
  padding: 0.35rem 0.4rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  line-height: 1.4;
}
.route > li + li::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 100%;
  height: 0.9rem;
  border-left: 1px solid var(--vp-c-text-2);
}
.branches {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}
.branches::before,
.branches::after {
  content: '';
  position: absolute;
  inset-inline: calc(25% - 0.1625rem);
  border-top: 1px solid var(--vp-c-text-2);
}
.branches::before {
  top: 0;
}
.branches::after {
  bottom: 0;
}
.polysilicon-routes .branch {
  height: 100%;
  grid-template-rows: 1fr auto;
  padding-block: 0.65rem;
}
.branch::before,
.branch::after {
  content: '';
  position: absolute;
  left: 50%;
  height: 0.65rem;
  border-left: 1px solid var(--vp-c-text-2);
}
.branch::before {
  top: 0;
}
.branch::after {
  bottom: 0;
}
.route.chemical > li {
  border-color: var(--vp-c-indigo-2);
}
.route.metallurgical > li {
  border-color: var(--vp-c-green-2);
}
.detail {
  display: block;
  color: var(--vp-c-text-2);
}
</style>
