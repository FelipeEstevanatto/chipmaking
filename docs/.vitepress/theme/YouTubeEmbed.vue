<script setup lang="ts">
import { useIsEnglish } from './locale'
defineProps<{
  id: string
  title?: string
}>()

const isEnglish = useIsEnglish()
</script>

<template>
  <div class="video-embed">
    <iframe
      :src="`https://www.youtube-nocookie.com/embed/${id}`"
      :title="title ?? 'YouTube video'"
      allow="
        accelerometer;
        autoplay;
        clipboard-write;
        encrypted-media;
        gyroscope;
        picture-in-picture;
        web-share;
      "
      allowfullscreen
      loading="lazy"
    />
  </div>
  <p class="video-source">
    <a :href="`https://www.youtube.com/watch?v=${id}`" target="_blank" rel="noopener noreferrer">
      {{ title }} · {{ isEnglish ? 'Watch on YouTube' : 'Ver no YouTube' }}
    </a>
  </p>
</template>
