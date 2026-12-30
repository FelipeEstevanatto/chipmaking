<script setup lang="ts">
import type { StageIconName } from './stage-visuals'

defineProps<{ name: StageIconName }>()
</script>

<template>
  <svg
    class="stage-icon"
    viewBox="0 0 64 64"
    fill="none"
    stroke="var(--ink)"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- Quartz prisms with distinct termination and side faces. -->
    <g v-if="name === 'crystal'">
      <path class="light" d="M18 48 20 17 32 4 44 17 46 48 32 59Z" />
      <path class="colour" d="M32 4 44 17 46 48 32 59 32 24Z" />
      <path d="M20 17 32 24 44 17" />
      <path class="light" d="M12 49 5 30 10 19 21 25 30 53 24 58Z" />
      <path class="colour" d="M5 30 16 34 24 58 12 49Z" />
      <path d="M16 34 21 25" />
      <path class="light" d="M35 57 42 34 55 24 59 40 49 54Z" />
      <path class="colour" d="M35 57 51 42 59 40 49 54Z" />
      <path d="M42 34 51 42 55 24" />
    </g>

    <!-- Siemens reactor with two heated rod pairs under a bell jar. -->
    <g v-else-if="name === 'column'">
      <path class="light" d="M10 47V26a22 20 0 0 1 44 0v21Z" />
      <path class="solid" d="M18 47V24h10v23m8 0V24h10v23" />
      <path d="M27 11q-8 2-11 9M14 52v6h8v-6m20 0v6h8v-6" />
      <rect class="colour" x="5" y="46" width="54" height="7" rx="2" />
    </g>

    <g v-else-if="name === 'wafer'">
      <path class="light" d="M28 58a27 27 0 1 1 8 0l-4-5Z" />
      <path class="colour" stroke="none" d="M10 41 41 10q8 3 12 10L20 53q-7-4-10-12Z" />
      <path class="fine" d="M14 13v37m9-43v49m9-51v47m9-45v49m9-43v37M13 13h38M7 22h50M5 31h54M7 40h50M12 49h40" />
      <path class="ink" d="M32 22h9v9h-9z" />
    </g>

    <!-- Mask openings, projection lens and exposure field. -->
    <g v-else-if="name === 'mask'">
      <path class="light" d="M9 11h46L44 28 39 49H25l-5-21Z" />
      <path d="m18 11 8 17 10 21m10-38-8 17-10 21" />
      <path class="ink" d="M6 6h8v7H6zm16 0h20v7H22zm28 0h8v7h-8z" />
      <path class="colour" d="M12 28q20-14 40 0-20 14-40 0Z" />
      <path class="light" d="m12 44-7 8v5h54v-5l-7-8h-7M12 44h7" />
      <path class="colour" d="M5 52h54v5H5z" />
      <path d="M24 48h16" />
    </g>

    <!-- Raised fin under a gate that wraps over the top and both sides. -->
    <g v-else-if="name === 'transistor'">
      <path class="light" d="m4 39 30-16 26 13v9L30 61 4 48Z" />
      <path d="m4 39 26 13 30-16M30 52v9" />
      <path class="colour" d="M14 36V24L45 8l8 4v13L22 41Z" />
      <path d="m14 24 8 4 31-16M22 28v13" />
      <path class="light" d="M10 24V12l9-5 31 16v18l-9 5V29L10 12" />
      <path class="colour" d="m41 29 9-6v18l-9 5Z" />
      <path class="ink" d="m33 25 8 4v17l-8-4Z" />
    </g>

    <g v-else-if="name === 'package'">
      <path d="M17 5v54M27 5v54M37 5v54M47 5v54M5 17h54M5 27h54M5 37h54M5 47h54" />
      <rect class="light" x="11" y="11" width="42" height="42" rx="5" />
      <rect class="colour" x="20" y="20" width="24" height="24" rx="2" />
      <path class="fine" d="M21 27h14v16M28 28v8h-7M35 34h8" />
      <circle class="ink" cx="16" cy="16" r="1" />
    </g>

    <g v-else-if="name === 'solar'">
      <circle class="colour" cx="43" cy="15" r="7" />
      <path d="M43 3v1m11 1-3 3m6 8h3M32 5l3 3M27 16h3M32 51v7m-9 0h18" />
      <path class="light" d="M13 25h38l9 25H4Z" />
      <path class="colour" d="M26 25h12l3 25H23Z" />
      <path d="M9 37h46" />
    </g>

    <g v-else-if="name === 'book'">
      <path class="colour" d="M4 16q14-3 28 4 14-7 28-4v38q-15-4-28 2-13-6-28-2Z" />
      <path class="light" d="M9 9q13-1 23 6 10-7 23-6v37q-12-1-23 7-11-8-23-7Z" />
      <path d="M32 15v38m-17-34 10 3m-10 6 10 3m-10 6 7 2m17-17 10-3m-10 12 10-3m-10 12 7-3" />
    </g>

    <!-- Supply hubs on a folded map. -->
    <g v-else-if="name === 'chart'">
      <path class="light" d="m5 16 18-8 18 8 18-8v40l-18 8-18-8-18 8Z" />
      <path class="colour" d="m23 8 18 8v40l-18-8Z" />
      <path d="m14 35 16-12 6 17 15-13" />
      <circle v-for="[x, y] in [[14, 35], [30, 23], [36, 40], [51, 27]]" :key="x" :cx="x" :cy="y" r="4" fill="var(--vp-c-bg)" />
    </g>
  </svg>
</template>

<style scoped>
.stage-icon {
  --ink: color-mix(in srgb, currentColor 26%, var(--vp-c-text-1));
  display: block;
  width: 100%;
  height: 100%;
}
.light { fill: color-mix(in srgb, currentColor 24%, var(--vp-c-bg)); }
.colour { fill: currentColor; }
.ink { fill: var(--ink); }
.fine { stroke-width: 1.5; }
.solid {
  stroke: currentColor;
  stroke-width: 5;
}
</style>
