<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { chaptersFor, sections } from './navigation'
import { useIsEnglish, useLocalePath } from './locale'
import { STAGE_ACCENTS } from './stage-visuals'
import { CHAIN_UPSTREAM, CHAIN_CHIP_BRANCH } from './chain'
import ReadingPath from './ReadingPath.vue'
import StageIcon from './StageIcon.vue'

const props = defineProps<{ footer?: boolean }>()
const prefix = props.footer ? 'footer-' : ''
const { page } = useData()
const english = useIsEnglish()
const lang = computed(() => english.value ? 'en' : 'pt')
const localize = useLocalePath()
const href = (path: string) => withBase(localize(path))
const current = computed(() => '/' + page.value.relativePath.replace(/^en\//, '').replace(/\.md$/, ''))
const section = computed(() => sections.find(s => s.chapters.some(c => c.path === current.value)))
const materials = chaptersFor('materials')
const chips = chaptersFor('chips')
const solar = chaptersFor('solar')
const all = sections.flatMap(s => s.chapters)
const route = computed(() => {
  switch (section.value?.route) {
    case 'materials':
    case 'chips': return [...materials, ...chips]
    case 'solar': return [...materials, ...solar]
    case 'reference': return chaptersFor('reference')
    case 'panorama': return chaptersFor('panorama')
    default: return []
  }
})
const index = computed(() => route.value.findIndex(c => c.path === current.value))
const position = computed(() => english.value
  ? 'Chapter ' + (index.value + 1) + ' of ' + route.value.length
  : 'Capítulo ' + (index.value + 1) + ' de ' + route.value.length)
const order = computed(() => all.findIndex(c => c.path === current.value))
const previous = computed(() => route.value[index.value - 1] ?? all[order.value - 1])
const next = computed(() => route.value[index.value + 1] ?? all[order.value + 1] ?? all[0])
const branch = computed(() => {
  const wafer = CHAIN_UPSTREAM.find(n => n.accent === 'wafer')
  if (current.value === wafer?.path || current.value === wafer?.extra?.path) return solar[0]
  if (section.value?.route === 'solar') return chips[0]
  const litho = CHAIN_CHIP_BRANCH.find(n => n.accent === 'fab')
  if (current.value === litho?.path) return litho?.extra
  if (current.value === litho?.extra?.path) return litho
})
const expanded = ref(false)
const toggle = ref<HTMLButtonElement>()
watch(current, () => { expanded.value = false })
function close() {
  expanded.value = false
  toggle.value?.focus()
}
</script>

<template>
  <div v-if="section && index >= 0" :class="footer ? 'chapter-footer' : 'orientation'"  :style="{ '--accent': STAGE_ACCENTS[section.accent] }"
    @keydown.esc="expanded && close()">
    <nav :aria-label="footer ? (english ? 'Continue reading' : 'Continuar a leitura') : (english ? 'Chapter navigation' : 'Navegação entre capítulos')">
      <div class="heading">
        <span class="icon"><StageIcon :name="section.icon" /></span>
        <strong>{{ section.title[lang].replace(/^\d+\. /, '') }}</strong>
        <span class="position">{{ position }}</span>
      </div>
      <div class="rail">
        <a v-for="(chapter, i) in route" :key="chapter.path" :href="href(chapter.path)"
          :aria-current="i === index ? 'step' : undefined"
          :class="{ past: i < index }" :aria-label="(i + 1) + '. ' + chapter.title[lang]">
          <span class="tip">{{ chapter.title[lang] }}</span>
        </a>
      </div>
      <div class="neighbors">
        <a v-if="previous" :href="href(previous.path)">
          <span aria-hidden="true">←</span>
          <span><small>{{ english ? 'Previous' : 'Anterior' }}</small>{{ previous.title[lang] }}</span>
        </a>
        <a :href="href(next.path)">
          <span><small>{{ english ? 'Next' : 'Próximo' }}</small>{{ next.title[lang] }}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </nav>
    <div class="options">
      <button ref="toggle" type="button" :aria-expanded="expanded" :aria-controls="prefix + 'all-chapters'"  @click="expanded = !expanded">
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <path d="M2 5h2m3 0h11M2 10h2m3 0h11M2 15h2m3 0h11"/>
        </svg>
        {{ english ? (expanded ? 'Hide reading path' : 'Full reading path') : (expanded ? 'Ocultar trilha' : 'Ver trilha completa') }}
      </button>
      <a v-if="branch" :href="href(branch.path)">
        <span aria-hidden="true">↳</span>
        {{ 'title' in branch ? branch.title[lang] : branch[lang] }}
      </a>
    </div>
    <div :id="prefix + 'all-chapters'" >
      <ReadingPath v-if="expanded" :current="current" />
    </div>
  </div>
</template>

<style scoped>
.orientation, .chapter-footer {
  --ink: color-mix(in srgb, var(--accent) 43%, var(--vp-c-text-1));
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.heading, .neighbors a, .options, .options > * {
  display: flex;
  align-items: center;
  gap: .5rem;
}
.heading { font-size: .95rem; color: var(--ink); }
.icon { width: 2rem; color: var(--accent); flex: none; }
.position { margin-left: auto; color: var(--vp-c-text-2); font-size: .82rem; text-align: right; }
.rail { display: flex; margin: .12rem 0; }
.rail a {
  position: relative;
  flex: 1;
  height: 32px;
  display: grid;
  place-items: center;
  color: var(--vp-c-text-2);
}
.rail a::before {
  content: '';
  position: absolute;
  height: 2px;
  left: 50%;
  width: 100%;
  background: var(--vp-c-divider);
}
.rail a:last-child::before { display: none; }
.rail a::after {
  content: '';
  width: 10px;
  height: 10px;
  position: relative;
  border: 2px solid currentColor;
  border-radius: 50%;
  background: var(--vp-c-bg);
}
.rail .past::before, .rail .past::after, .rail [aria-current]::after { background: var(--ink); border-color: var(--ink); }
.rail [aria-current]::after { width: 15px; height: 15px; box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent); }
.tip {
  display: none;
  position: absolute;
  bottom: 100%;
  z-index: 2;
  width: max-content;
  max-width: min(11rem, 43vw);
  padding: .35rem .65rem;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-size: .82rem;
  line-height: 1.4;
  border-radius: 6px;
}
.rail a:nth-child(-n+3) .tip { left: 0; }
.rail a:nth-last-child(-n+3) .tip { right: 0; }
.rail a:is(:hover,:focus-visible) .tip { display: block; }
.neighbors { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.neighbors a { font-size: .94rem; line-height: 1.35; font-weight: 550; padding: .25rem 0; }
.neighbors a:last-child { text-align: right; justify-content: flex-end; }
.neighbors small { display: block; color: var(--vp-c-text-2); font-size: .76rem; }
.neighbors [aria-hidden] { color: var(--ink); font-size: 1.25rem; }
.options { justify-content: space-between; flex-wrap: wrap; gap: 0 .75rem; padding: .25rem 0; }
.options > * { color: var(--vp-c-brand-1); min-height: 38px; font-size: .85rem; font-weight: 550; }
.neighbors a:hover, .options > :hover { color: var(--vp-c-brand-1); text-decoration: underline; }
:is(.orientation, .chapter-footer) :is(button,a):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 500px) {
  .neighbors a { font-size: .85rem; gap: .35rem; }
  .neighbors { gap: .5rem; }
  .heading { font-size: .87rem; }
}
.chapter-footer {
  margin: 2.5rem 0 0;
  border: 0;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 1.25rem;
}
.chapter-footer .neighbors {
  margin-block: .5rem;
  gap: .75rem;
}
.chapter-footer .neighbors a {
  padding: .85rem 1rem;
  gap: .85rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  font-size: 1rem;
  overflow-wrap: anywhere;
}
.chapter-footer .neighbors a:last-child {
  background: color-mix(in srgb, var(--accent) 10%, var(--vp-c-bg));
  border-color: color-mix(in srgb, var(--accent) 45%, var(--vp-c-divider));
}
.chapter-footer .neighbors a:is(:hover, :focus-visible) {
  border-color: var(--ink);
  color: var(--ink);
  text-decoration: none;
}
.chapter-footer .neighbors small {
  margin-bottom: .2rem;
  font-size: .8rem;
}
.chapter-footer .options > * { min-height: 44px; }
.chapter-footer .options a {
  padding-inline: .75rem;
  border-radius: 9px;
  background: var(--vp-c-brand-soft);
}
@media (max-width: 600px) {
  .chapter-footer .neighbors { grid-template-columns: 1fr; gap: .5rem; }
  .chapter-footer .neighbors a { padding: .7rem .9rem; font-size: .95rem; }
  .chapter-footer .options { justify-content: center; }
}
</style>
