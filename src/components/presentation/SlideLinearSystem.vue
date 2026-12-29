<script setup>
import MathText from '../../guided/MathText.vue'
import LinearSystemFigure from '../../labs/LinearSystemFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="linear-system-slide">
      <LinearSystemFigure v-bind="slide.figure" class="linear-system-slide__figure" />
      <MathText tag="p" :text="slide.caption" class="text-slide-body font-semibold text-slide-ink linear-system-slide__caption" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.linear-system-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
}
.linear-system-slide__figure {
  width: min(57%, 900px);
  max-height: 620px;
  --system-first: var(--color-slide-red);
  --system-second: var(--color-slide-ink);
  --system-reference: var(--color-slide-line);
  --system-point: var(--color-slide-red);
  --system-legend-font: 30px;
}
.linear-system-slide__caption {
  margin: 0;
  max-width: 24ch;
}
</style>
