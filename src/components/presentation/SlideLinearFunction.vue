<script setup>
import MathText from '../../guided/MathText.vue'
import FunctionFigure from '../../labs/FunctionFigure.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

defineProps({ slide: { type: Object, required: true } })
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="linear-function-slide">
      <FunctionFigure
        class="linear-function-slide__figure"
        :a="slide.figure.a"
        :b="slide.figure.b"
        :domain="slide.figure.domain"
        :range="slide.figure.range"
        :show-details="slide.figure.showDetails !== false" />
      <div class="linear-function-slide__copy">
        <MathText v-if="slide.caption" tag="p" :text="slide.caption"
          class="text-slide-heading font-bold text-slide-ink linear-function-slide__caption" />
        <ul v-if="slide.observations?.length" class="slide-list text-slide-body text-slide-ink">
          <li v-for="(observation, index) in slide.observations" :key="index">
            <MathText tag="span" :text="observation" />
          </li>
        </ul>
      </div>
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.linear-function-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 56px;
}
.linear-function-slide .linear-function-slide__figure {
  flex-shrink: 0;
  width: min(48%, 580px);
  min-width: 0;
  --color-ink: var(--color-slide-ink);
  --color-digital: var(--color-slide-ink);
  --color-presentation: var(--color-slide-red);
}
.linear-function-slide .linear-function-slide__figure :deep(.function-figure__formula) {
  font-size: 40px;
}
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__tick-label),
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__origin) {
  font-size: 30px;
}
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__axis-label) {
  font-size: 34px;
}
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__point-label) {
  font-size: 34px;
}
/* Scheid het label bij het y-snijpunt van de schaalcijfers op de x-as. */
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__point-label[data-point='y-intercept']) {
  transform: translate(12px, 28px);
}
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__curve) {
  stroke-width: 6px;
}
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__tick-label--minor),
.linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__tick-label--edge) {
  display: none;
}
@media (max-height: 560px) {
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__tick-label),
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__origin) {
    font-size: 48px;
  }
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__axis-label) {
    font-size: 40px;
  }
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__point-label) {
    font-size: 44px;
  }
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__axes line) {
    stroke-width: 5px;
  }
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__axis-label--x) {
    transform: translateY(-24px);
  }
  .linear-function-slide .linear-function-slide__figure :deep(.coordinate-plane__axis-label--y) {
    transform: translateY(14px);
  }
}
.linear-function-slide__copy {
  display: grid;
  gap: 24px;
  max-width: 700px;
  min-width: 0;
}
.linear-function-slide__caption {
  margin: 0;
}
.linear-function-slide__copy .slide-list > li {
  margin-bottom: 18px;
}
.linear-function-slide__copy .slide-list > li:last-child {
  margin-bottom: 0;
}
</style>
