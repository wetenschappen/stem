<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import { equationLatex, inlineMath } from './equations.js'

const props = defineProps({ equation: { type: Object, required: true } })
const formula = computed(() => inlineMath(equationLatex(props.equation)))
</script>

<template>
  <figure class="equation-figure">
    <MathText :text="formula" />
  </figure>
</template>

<style scoped>
.equation-figure {
  width: 100%;
  min-width: 0;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(24px, 4vw, 58px);
  line-height: 1.55;
  text-align: center;
}
.equation-figure :deep(.katex) { font-size: 1em; }
</style>
