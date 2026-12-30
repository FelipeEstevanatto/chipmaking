<script setup lang="ts">
import { withBase } from 'vitepress'
import Cite from './Cite.vue'

interface SeeAlsoLink {
  text: string
  /** Root-absolute content path, e.g. `/polissilicio` or `/en/polissilicio`. */
  href: string
  current?: boolean
  note?: string
  /** Citation id rendered as a footnote marker after the note. */
  cite?: string
}

import { useIsEnglish } from './locale'

const props = defineProps<{
  title?: string
  links: SeeAlsoLink[]
}>()

const isEnglish = useIsEnglish()

function resolvedTitle() {
  return props.title || (isEnglish.value ? 'See also' : 'Veja também')
}
</script>

<template>
  <nav class="see-also" :aria-label="resolvedTitle()">
    <p class="see-also-title">{{ resolvedTitle() }}</p>
    <ul>
      <li v-for="link in links" :key="link.href">
        <a :href="withBase(link.href)" :aria-current="link.current ? 'page' : undefined">{{ link.text }}</a><template v-if="link.note"> - {{ link.note }}</template><Cite v-if="link.cite" :id="link.cite" />
      </li>
    </ul>
  </nav>
</template>
