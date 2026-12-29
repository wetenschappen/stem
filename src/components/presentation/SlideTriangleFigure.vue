<script setup>
import { computed } from 'vue'
import TriangleFigure from '../../labs/TriangleFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

const props = defineProps({ slide: { type: Object, required: true } })

// Hoge roosters krijgen een kleinere breedte, zodat de figuur samen met de
// titel en het bijschrift binnen het 16:9-canvas past.
const figureWidth = computed(() => {
  const grid = props.slide.figure?.grid ?? [14, 6]
  if (!Array.isArray(grid) || grid.length !== 2) return 1160
  const ratio = (grid[0] * 36 + 50) / (grid[1] * 36 + 44)
  return Math.min(1160, Math.round(560 * ratio))
})
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="geometry-slide">
      <TriangleFigure v-bind="slide.figure" :style="{ width: `min(100%, ${figureWidth}px)` }" />
      <p class="text-slide-body font-semibold text-slide-ink">{{ slide.caption }}</p>
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.geometry-slide { display: grid; justify-items: center; gap: .4rem; text-align: center; }
.geometry-slide .triangle-figure { width: min(100%, 1160px); --geometry-halo: var(--color-slide-paper); }
.geometry-slide p { margin: 0; max-width: 46ch; }
</style>
