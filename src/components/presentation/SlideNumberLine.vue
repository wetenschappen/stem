<script setup>
import MathText from '../../guided/MathText.vue'
import NumberLineFigure from '../../labs/NumberLineFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="number-line-slide">
      <NumberLineFigure v-bind="slide.figure" />
      <MathText tag="p" :text="slide.caption" class="text-slide-body font-semibold text-slide-ink" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.number-line-slide { display: grid; justify-items: center; gap: .65rem; padding: 1.25rem 0; text-align: center; }
.number-line-slide .number-line-figure {
  width: min(100%, 1280px);
  font-size: 50px; /* De presentatiemodal schaalt het vaste 16:9-canvas. */
  --number-line-ink: var(--color-slide-ink);
  --number-line-point: var(--color-slide-red);
  --number-line-paper: white;
  --number-line-stroke: 3.5px;
}
.number-line-slide p { margin: 0; max-width: 46ch; }
</style>
