<script setup lang="ts">
import { useIsEnglish } from './locale'
import { FLAT_TABLE } from './wafer-edge'

const isEnglish = useIsEnglish()

function angle(value: number | null): string {
  if (value === null) return isEnglish.value ? 'None' : 'Ausente'
  return `${value}°`
}
</script>

<template>
  <table class="wafer-flat-table">
    <caption>{{ isEnglish ? 'Secondary flat angle' : 'Ângulo do flat secundário' }}</caption>
    <thead>
      <tr>
        <th scope="col">{{ isEnglish ? 'Type' : 'Tipo' }}</th>
        <th scope="col">{{ isEnglish ? 'Orientation' : 'Orientação' }}</th>
        <th scope="col">≤125 mm</th>
        <th scope="col">150 mm</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in FLAT_TABLE" :key="row.doping + row.orientation">
        <td>{{ row.doping }}</td>
        <td>{{ row.orientation }}</td>
        <td>{{ angle(row.secondary) }}</td>
        <td>{{ angle(row.secondary150 ?? row.secondary) }}</td>
      </tr>
    </tbody>
  </table>
</template>
