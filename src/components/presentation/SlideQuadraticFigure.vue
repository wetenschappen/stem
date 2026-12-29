<script setup>
import MathText from '../../guided/MathText.vue'
import QuadraticFigure from '../../labs/QuadraticFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="quadratic-slide">
      <QuadraticFigure v-bind="slide.figure" />
      <MathText tag="p" :text="slide.caption" class="text-slide-body font-semibold text-slide-ink" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.quadratic-slide { display: flex; align-items: center; gap: 56px; justify-content: center; }
.quadratic-slide .quadratic-figure { width: min(57%, 900px); max-height: 580px; --color-digital: var(--color-slide-red); }
.quadratic-slide p { margin: 0; max-width: 24ch; }
</style>
