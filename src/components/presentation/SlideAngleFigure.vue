<script setup>
import MathText from '../../guided/MathText.vue'
import AngleFigure from '../../labs/AngleFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="angle-slide">
      <AngleFigure class="angle-slide__figure" v-bind="slide.figure" />
      <MathText tag="p" :text="slide.caption" class="text-slide-body font-semibold text-slide-ink" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.angle-slide { display: grid; justify-items: center; gap: .65rem; padding: 1.25rem 0; text-align: center; }
.angle-slide .angle-slide__figure {
  width: min(100%, 540px);
  --angle-ink: var(--color-slide-ink);
  --angle-arc: var(--color-slide-red);
  --angle-unknown: var(--color-slide-red);
  --angle-halo: var(--color-slide-paper);
}
.angle-slide p { margin: 0; max-width: 46ch; }
</style>
