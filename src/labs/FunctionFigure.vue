<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import CoordinatePlane from './CoordinatePlane.vue'
import { formatDecimal } from './plot.js'
import { formatLinearFormula, linearValue, linearZero } from './linear-function.js'

const props = defineProps({
  a: { type: Number, required: true },
  b: { type: Number, required: true },
  domain: { type: Array, default: () => [-6, 6] },
  range: { type: Array, default: () => [-6, 6] },
  showDetails: { type: Boolean, default: true },
})

function within(value, span) {
  if (!Array.isArray(span) || span.length < 2) return false
  const low = Math.min(span[0], span[1])
  const high = Math.max(span[0], span[1])
  return value >= low - 1e-9 && value <= high + 1e-9
}

const formula = computed(() => formatLinearFormula(props.a, props.b))
const formulaText = computed(() => `\\(${formula.value}\\)`)
const zero = computed(() => linearZero(props.a, props.b))

const curves = computed(() => [{
  id: 'function-figure',
  fn: x => linearValue(props.a, props.b, x),
}])
const points = computed(() => {
  const list = []
  if (within(0, props.domain) && within(props.b, props.range)) {
    list.push({
      id: 'y-intercept',
      x: 0,
      y: props.b,
      label: props.showDetails ? `(0; ${formatDecimal(props.b)})` : '',
      color: 'var(--color-digital)',
    })
  }
  if (zero.value !== null && within(zero.value, props.domain) && within(0, props.range)) {
    list.push({
      id: 'zero',
      x: zero.value,
      y: 0,
      label: props.showDetails ? `(${formatDecimal(zero.value)}; 0)` : '',
      color: 'var(--color-presentation)',
    })
  }
  return list
})
const ariaLabel = computed(() => {
  if (!props.showDetails) return 'Een rechte in een genummerd assenstelsel; de kruisingen met de assen zijn gemarkeerd.'
  const zeroPart = zero.value === null
    ? ''
    : ` en nulpunt (${formatDecimal(zero.value)}; 0)`
  return `De grafiek van ${formula.value} met het snijpunt met de y-as in (0; ${formatDecimal(props.b)})${zeroPart}.`
})
</script>

<template>
  <figure class="function-figure">
    <CoordinatePlane
      :domain="domain"
      :range="range"
      :curves="curves"
      :points="points"
      :aria-label="ariaLabel" />
    <figcaption class="function-figure__caption">
      <MathText class="function-figure__formula" :text="formulaText" />
    </figcaption>
  </figure>
</template>

<style scoped>
.function-figure {
  width: 100%;
  min-width: 0;
  margin: 0;
  color: var(--color-ink);
  background: transparent;
}
.function-figure__caption {
  margin-block-start: 4px;
  color: var(--color-ink);
  text-align: center;
}
.function-figure__formula {
  display: inline-block;
  color: var(--color-ink);
  font-size: clamp(22px, 2.2vw, 32px);
  font-weight: 700;
  line-height: 1.2;
}
.function-figure__formula :deep(.katex) {
  font-size: 1em;
}
</style>
