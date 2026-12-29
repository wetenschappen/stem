<script setup>
import MathText from '../../guided/MathText.vue'
import HistogramFigure from '../../labs/HistogramFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="histogram-slide">
      <HistogramFigure class="histogram-slide__figure" v-bind="slide.figure" />
      <MathText tag="p" :text="slide.caption" class="text-slide-body font-semibold text-slide-ink" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.histogram-slide { display: grid; justify-items: center; gap: .65rem; padding: 1.25rem 0; text-align: center; }
.histogram-slide .histogram-slide__figure {
  width: min(100%, 640px);
  --histogram-ink: var(--color-slide-ink);
  --histogram-bar: var(--color-slide-red);
  --histogram-bar-soft: var(--color-slide-red-soft);
  --histogram-halo: var(--color-slide-paper);
}
.histogram-slide p { margin: 0; max-width: 46ch; }
</style>
