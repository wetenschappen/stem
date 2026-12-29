<script setup>
import { computed } from 'vue'
import MathText from '../../guided/MathText.vue'
import LinearSignTable from '../../labs/LinearSignTable.vue'
import { linearSign, linearZeroInfo } from '../../labs/linear-function.js'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

const props = defineProps({ slide: { type: Object, required: true } })
const signs = computed(() => linearSign(props.slide.a, props.slide.b))
const zero = computed(() => {
  const info = linearZeroInfo(props.slide.a, props.slide.b)
  return info.denominator === 1 ? info.decimal : info.fraction.replace('-', '−')
})
</script>

<template>
  <MathSlideWrapper :title="slide.title">
    <div class="sign-table-slide">
      <LinearSignTable presentation :zero="zero" :left="signs.left" :right="signs.right" />
      <MathText v-if="slide.caption" tag="p" :text="slide.caption"
        class="text-slide-body font-semibold text-slide-ink sign-table-slide__caption" />
      <MathText v-if="slide.note" tag="p" :text="slide.note"
        class="text-slide-small font-semibold text-slide-ink sign-table-slide__note" />
    </div>
  </MathSlideWrapper>
</template>

<style scoped>
.sign-table-slide {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  margin-top: 16px;
}
.sign-table-slide :deep(.linear-sign-table) {
  border-collapse: collapse;
  color: var(--color-slide-ink);
  font-family: 'IBM Plex Mono', monospace;
  font-size: 42px;
}
.sign-table-slide :deep(.linear-sign-table :is(th, td)) {
  min-width: 220px;
  padding: 16px 24px;
  border: 2px solid var(--color-slide-ink);
  text-align: center;
}
.sign-table-slide :deep(.linear-sign-table thead th) {
  background: var(--color-slide-ink);
  color: var(--color-slide-paper);
  font-weight: 700;
}
.sign-table-slide :deep(.linear-sign-table tbody th) {
  background: var(--color-slide-soft);
  font-weight: 700;
}
.sign-table-slide :deep(.linear-sign-table tbody td) {
  background: var(--color-slide-paper);
  font-size: 54px;
  font-weight: 700;
}
.sign-table-slide :deep(.linear-sign-table tbody td[data-sign='-']) {
  color: var(--color-slide-red);
}
.sign-table-slide__caption,
.sign-table-slide__note {
  max-width: 58ch;
  margin: 0;
  text-align: left;
}
</style>
