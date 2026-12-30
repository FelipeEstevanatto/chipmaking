<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { chaptersFor, sections } from './navigation'
import { useIsEnglish, useLocalePath } from './locale'
import { STAGE_ACCENTS } from './stage-visuals'
import SeeAlso from './SeeAlso.vue'
import StageIcon from './StageIcon.vue'

withDefaults(defineProps<{ current?: string; prefix?: string }>(), { prefix: '' })
const english = useIsEnglish()
const lang = computed(() => english.value ? 'en' : 'pt')
const localePath = useLocalePath()
const materials = chaptersFor('materials')
const tracks = [
  {
    id: 'materials',
    title: { pt: 'Do quartzo ao wafer', en: 'From quartz to wafer' },
    chapters: materials,
    start: 1,
    accent: STAGE_ACCENTS.wafer,
  },
  {
    id: 'chips',
    title: { pt: 'Do wafer ao chip', en: 'From wafer to chip' },
    chapters: chaptersFor('chips'),
    start: materials.length + 1,
    accent: STAGE_ACCENTS.fab,
  },
]
const solar = chaptersFor('solar')
const resources = sections.filter(s => s.route === 'panorama' || s.route === 'reference')
const number = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <div class="guide">
    <nav class="reading-path" :aria-label="english ? 'Reading path' : 'Trilha de leitura'">
      <section
        v-for="track in tracks"
        :key="track.id"
        class="track"
        :style="{ '--accent': track.accent }"
        :aria-labelledby="prefix + 'path-' + track.id"
      >
        <header>
          <span class="range">
            {{ english ? 'Chapters' : 'Capítulos' }}
            {{ number(track.start) }}–{{ number(track.start + track.chapters.length - 1) }}
          </span>
          <h3 :id="prefix + 'path-' + track.id">{{ track.title[lang] }}</h3>
          <svg class="art" viewBox="0 0 150 96" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <g v-if="track.id === 'materials'" transform="translate(85 65) rotate(-25)">
              <defs>
                <clipPath :id="prefix + 'trail-wafer'" ><circle r="58" /></clipPath>
              </defs>
              <circle r="63" stroke-dasharray="2 5" opacity=".6" />
              <circle r="58" fill="currentColor" fill-opacity=".13" />
              <g :clip-path="'url(#' + prefix + 'trail-wafer)'" >
                <path d="M-60 38 38-60H60L-60 60Z" fill="currentColor" opacity=".13" stroke="none" />
                <path v-for="i in 9" :key="i" :d="'M' + (i-5)*13 + ' -58v116M-58 ' + (i-5)*13 + 'h116'" opacity=".65" />
                <path d="M-26-39h13v13h-13zM0-26h13v13H0zM-39-13h13V0h-13zM13 0h13v13H13z" fill="currentColor" opacity=".55" />
              </g>
            </g>
            <g v-else transform="translate(88 51) rotate(-15)" stroke-linejoin="round">
              <g v-for="i in 4" :key="i" :transform="'rotate(' + i*90 + ')'">
                <path d="M-22-32v-12l-13-13v-26M-11-32v-34M0-32v-14l10-10v-23M11-32v-10l13-13M22-32v-9l22-22" opacity=".7" />
                <circle cx="-22" cy="-44" r="2" fill="currentColor" />
                <circle cx="24" cy="-55" r="2" fill="currentColor" />
              </g>
              <rect x="-32" y="-32" width="64" height="64" rx="5" fill="currentColor" fill-opacity=".14" />
              <rect x="-25" y="-25" width="50" height="50" rx="2" />
              <path d="M-20-20h24V4h-24zM9-20h11V4H9zM-20 9h40v11h-40z" fill="currentColor" fill-opacity=".35" />
              <path d="M-15-15h14v14h-14zM-15 14h8m4 0h8m4 0h7" />
            </g>
          </svg>
        </header>
        <ol :start="track.start" :aria-label="track.title[lang]" role="list">
          <li v-for="(chapter, index) in track.chapters" :key="chapter.path">
            <a class="chapter" :aria-current="current === chapter.path ? 'page' : undefined"
              :href="withBase(localePath(chapter.path))">
              <span class="step">{{ number(track.start + index) }}</span>
              <span>{{ chapter.title[lang] }}</span>
              <svg class="arrow" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 10h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </li>
        </ol>
      </section>
    </nav>

    <div class="branches">
      <a
        v-for="chapter in solar"
        :key="chapter.path"
        class="solar"
        :style="{ '--accent': STAGE_ACCENTS.solar }"
        :aria-current="current === chapter.path ? 'page' : undefined"
              :href="withBase(localePath(chapter.path))"
      >
        <span class="panel"><StageIcon name="solar" /></span>
        <span>
          <strong>{{ chapter.title[lang] }}</strong>
          <span class="note">
            {{ english
              ? 'After chapter ' + materials.length + ', see how a wafer becomes a solar cell.'
              : 'Depois do capítulo ' + materials.length + ', veja como o wafer se transforma em uma célula solar.' }}
          </span>
        </span>
        <svg class="arrow" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 10h14m-6-6 6 6-6 6" />
        </svg>
      </a>
      <div v-for="section in resources" :key="section.route" class="resource">
        <span class="symbol">
          <StageIcon :name="section.route === 'panorama' ? 'chart' : 'book'" />
        </span>
        <SeeAlso
          :title="section.title[lang]"
          :links="section.chapters.map(c => ({ text: c.title[lang], href: localePath(c.path), current: current === c.path }))"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.guide {
  container-type: inline-size;
  margin: 1.25rem 0 2rem;
  --gap: 1.25rem;
}

.reading-path, .branches {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gap);
}

.track, .solar {
  --ink: color-mix(in srgb, var(--accent) 40%, var(--vp-c-text-1));
  --edge: color-mix(in srgb, var(--accent) 30%, var(--vp-c-divider));
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
}

.track header {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 15px 15px 0 0;
  padding: 1.25rem 1.5rem;
  background: linear-gradient(110deg, color-mix(in srgb, var(--accent) 7%, var(--vp-c-bg)), color-mix(in srgb, var(--accent) 17%, var(--vp-c-bg)));
  border-bottom: 1px solid var(--edge);
}

.range {
  display: block;
  color: var(--ink);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1.5;
}

.track h3 {
  margin: 0.22rem 0 0;
  max-width: 70%;
  font-size: 1.3rem;
  line-height: 1.3;
  letter-spacing: -0.025em;
}

.art {
  position: absolute;
  z-index: -1;
  right: 0;
  bottom: 0;
  width: min(35%, 9.5rem);
  color: color-mix(in srgb, var(--accent) 85%, var(--vp-c-text-1));
}

.track ol {
  list-style: none;
  padding: 0.45rem;
  margin: 0;
}

.track li {
  position: relative;
  margin: 0;
}

.guide a {
  display: flex;
  align-items: center;
  color: var(--vp-c-text-1);
  line-height: 1.4;
  text-decoration: none;
}

.chapter {
  position: relative;
  padding: 0.61rem 1rem;
  gap: 0.9rem;
  font-size: 1rem;
  border-radius: 9px;
  font-weight: 500;
}

.track li:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 50%;
  height: 100%;
  left: calc(2rem - 1px);
  width: 2px;
  background: var(--edge);
}

.step {
  flex: none;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 10%, var(--vp-c-bg));
  border: 1px solid var(--edge);
  color: var(--ink);
  font-size: 0.8rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.arrow {
  flex: none;
  margin-left: auto;
  width: 1.15rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  color: var(--vp-c-text-2);
}

.branches {
  margin-top: var(--gap);
}

.solar {
  grid-column: 1 / -1;
  padding: 1rem 1.45rem;
  gap: 1rem;
  background: color-mix(in srgb, var(--accent) 8%, var(--vp-c-bg));
  border-color: var(--edge);
}

.panel {
  color: var(--accent);
  width: 3.2rem;
  flex: none;
}

.solar strong {
  font-size: 1.1rem;
  font-weight: 650;
}

.note {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.93rem;
  color: var(--vp-c-text-2);
}

.solar .arrow {
  color: var(--ink);
  width: 1.4rem;
}

.resource {
  position: relative;
  padding: 0.5rem 0.5rem 0;
}

.symbol {
  position: absolute;
  left: 1rem;
  width: 2rem;
  color: var(--vp-c-text-2);
}

.resource :deep(.see-also) {
  margin: 0;
  padding: 0;
  background: none;
  border: 0;
}

.resource :deep(.see-also-title) {
  margin: 0 0 0.45rem;
  padding: 0 0 0.7rem 3.25rem;
  font-size: 1.1rem;
  line-height: 2rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.resource :deep(ul) {
  list-style: none;
  padding: 0;
  margin: 0;
}

.resource :deep(li) {
  margin: 0;
}

.resource :deep(a) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 2.75rem;
  line-height: 1.45;
  padding: 0.45rem 0.7rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.resource :deep(a)::after {
  content: '';
  width: 0.44rem;
  height: 0.44rem;
  flex: none;
  margin: 0 0.45rem 0 1rem;
  border: solid var(--vp-c-text-2);
  border-width: 1.5px 1.5px 0 0;
  transform: rotate(45deg);
}

.guide :deep(a:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.chapter:is(:hover, :focus-visible), .solar:is(:hover, :focus-visible) {
  background: color-mix(in srgb, var(--accent) 15%, var(--vp-c-bg));
  color: var(--ink);
}

.chapter:is(:hover, :focus-visible) .arrow {
  color: var(--ink);
}

.resource :deep(a:is(:hover, :focus-visible)) {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

@container (max-width: 730px) {
  .reading-path, .branches { grid-template-columns: 1fr; }
  .reading-path, .branches { --gap: 1rem; }
}

@container (max-width: 420px) {
  .track header { padding: 1.1rem 1rem; }
  .track h3 { font-size: 1.13rem; }
  .chapter { gap: 0.65rem; padding-inline: 0.5rem; font-size: 0.94rem; }
  .track li:not(:last-child)::before { left: calc(1.5rem - 1px); }
  .solar { padding: 0.95rem; gap: 0.65rem; }
  .solar strong { font-size: 1rem; }
  .solar .arrow { width: 1rem; }
  .note { font-size: 0.875rem; line-height: 1.5; }
  .panel { width: 2.5rem; }
}

@container (max-width: 305px) {
  .track h3 { max-width: none; }
  .art { display: none; }
  .solar .arrow { display: none; }
}
.guide :deep(a[aria-current="page"]) {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
</style>
