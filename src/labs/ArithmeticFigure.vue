<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { arithmeticLatex } from './arithmetic.js'

const props = defineProps({ expression: { type: String, required: true } })
const formula = computed(() => {
  const latex = arithmeticLatex(props.expression)
  return latex === null ? props.expression : inlineMath(latex)
})
</script>

<template>
  <figure class="arithmetic-figure">
    <MathText :text="formula" />
  </figure>
</template>

<style scoped>
.arithmetic-figure {
  width: 100%;
  min-width: 0;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(24px, 4vw, 58px);
  line-height: 1.55;
  text-align: center;
}
.arithmetic-figure :deep(.katex) { font-size: 1em; }
</style>
