<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { allCitations } from './citations'

// VitePress can navigate with pushState, which does not update CSS :target.
const current = ref('')
function readHash() {
  current.value = window.location.hash
}
onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', readHash))
</script>

<template>
  <ol class="ref-list">
    <li
      v-for="c in allCitations"
      :id="`ref-${c.num}`"
      :key="c.key"
      class="ref-list-item"
      :aria-current="current === '#ref-' + c.num ? 'location' : undefined"
    >
      <span class="ref-list-num">[{{ c.num }}]</span>
      <span class="ref-list-body">
        <a
          v-if="c.url"
          class="ref-list-link"
          :href="c.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ c.title }}
        </a>
        <span v-else>{{ c.title }}</span>
        <span v-if="c.publisher" class="ref-list-publisher"> - {{ c.publisher }}</span>
        <span v-if="c.note" class="ref-list-note">{{ c.note }}</span>
      </span>
    </li>
  </ol>
</template>
