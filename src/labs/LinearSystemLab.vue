<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowRight, PhArrowCounterClockwise } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import LinearSystemFigure from './LinearSystemFigure.vue'
import ParameterControl from './ParameterControl.vue'
import {
  formatCoefficient, lineFormula, linearSystemSliderRange, linearSystemSolution, linearSystemTrials,
  pointLabel, sameLine, solutionInWindow, systemCheck,
} from './linear-system.js'

// Deze proef verandert telkens één coëfficiënt van de tweede rechte g;
// de eerste rechte blijft staan en het begin van g blijft als streeplijn zichtbaar.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  first: { type: Object, default: () => ({ ...labTypes['linear-system'].defaults.first }) },
  second: { type: Object, default: () => ({ ...labTypes['linear-system'].defaults.second }) },
  domain: { type: Array, default: () => [...labTypes['linear-system'].defaults.domain] },
  range: { type: Array, default: () => [...labTypes['linear-system'].defaults.range] },
  step: { type: Number, default: labTypes['linear-system'].defaults.step },
})
const emit = defineEmits(['update:title', 'focus-heading'])
const inputId = `${useId()}-parameter`
const sameValue = (left, right) => Math.abs(Number(left) - Number(right)) < 1e-9

const trials = computed(() => linearSystemTrials(props.first, props.second))
const trialIndex = ref(0)
const trial = computed(() => trials.value[trialIndex.value])
const secondA = ref(props.second.a)
const secondB = ref(props.second.b)
const activeSecond = computed(() => ({ a: secondA.value, b: secondB.value }))
const currentValue = computed(() => trial.value.parameter === 'a' ? secondA.value : secondB.value)
const sliderRange = computed(() => linearSystemSliderRange(props.first, props.second, trial.value.parameter))
const sliderMin = computed(() => sliderRange.value.min)
const sliderMax = computed(() => sliderRange.value.max)

const answer = ref(null)
const visited = ref(false)
const testing = computed(() => answer.value !== null)
const last = computed(() => trialIndex.value === trials.value.length - 1)
const targetText = computed(() => formatCoefficient(trial.value.target).replace('-', '−'))
const title = computed(() => testing.value
  ? `Test met ${trial.value.parameter === 'a' ? 'helling' : 'y-snijpunt'} ${targetText.value}.`
  : trial.value.question)
watch(title, text => emit('update:title', text), { immediate: true })

const formulas = computed(() => [
  { id: 'first', text: inlineMath(lineFormula(props.first, 'f') ?? '') },
  { id: 'second', text: inlineMath(lineFormula(activeSecond.value, 'g') ?? '') },
])
const solution = computed(() => linearSystemSolution(props.first, activeSecond.value))
const referenceVisible = computed(() => testing.value && Boolean(props.second) && !sameLine(props.second, activeSecond.value))
const referenceText = computed(() => inlineMath(lineFormula(props.second, 'g') ?? ''))
const observation = computed(() => {
  const current = solution.value
  if (current.kind === 'none') return 'De rechten zijn evenwijdig: geen oplossing.'
  if (current.kind === 'infinite') return 'De rechten vallen samen: oneindig veel oplossingen.'
  if (current.kind !== 'one') return ''
  const [f, g] = systemCheck(props.first, activeSecond.value, current)
  const label = pointLabel(current)
  if (!solutionInWindow(current, props.domain, props.range)) {
    return `${label} ligt buiten de grafiek: ${f.text} en ${g.text}.`
  }
  return `${label}: ${f.text} en ${g.text}.`
})
const result = computed(() => {
  if (!testing.value) return ''
  const start = props.second[trial.value.parameter]
  if (sameValue(currentValue.value, start)) return observation.value
  if (!sameValue(currentValue.value, trial.value.target)) return observation.value
  return `${answer.value === trial.value.answer ? 'Juist!' : 'Niet juist.'} ${observation.value}`
})

function setValue(value) {
  if (trial.value.parameter === 'a') secondA.value = value
  else secondB.value = value
  if (sameValue(value, trial.value.target)) visited.value = true
}
async function choose(index) {
  answer.value = index
  await nextTick()
  emit('focus-heading')
}
async function advance() {
  if (!visited.value) return
  trialIndex.value = last.value ? 0 : trialIndex.value + 1
  secondA.value = props.second.a
  secondB.value = props.second.b
  answer.value = null
  visited.value = false
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="linear-system-lab" :data-phase="testing ? 'test' : 'predict'" :data-trial="trial.id">
    <div class="linear-system-lab__visual">
      <div class="linear-system-lab__plane">
        <LinearSystemFigure :first="first" :second="activeSecond" :domain="domain" :range="range"
          :reference="testing ? second : null" :show-legend="false" />
      </div>
    </div>
    <div class="linear-system-lab__work">
      <div class="linear-system-lab__system" role="group" aria-label="Het stelsel">
        <p v-for="(formula, index) in formulas" :key="formula.id" class="linear-system-lab__formula"
          :data-line="formula.id">
          <span class="linear-system-lab__sample" aria-hidden="true"></span>
          <MathText :text="formula.text" />
        </p>
      </div>
      <div v-if="!testing" class="linear-system-lab__choices" role="group" :aria-label="trial.question">
        <button v-for="(choice, i) in trial.choices" :key="choice" type="button" class="btn btn-ghost"
          :data-prediction="i" @click="choose(i)">{{ choice }}</button>
      </div>
      <template v-else>
        <p v-if="referenceVisible" class="linear-system-lab__reference">
          <span class="linear-system-lab__dash" aria-hidden="true"></span>
          <span>Streeplijn: beginstand <MathText :text="referenceText" /></span>
        </p>
        <p class="linear-system-lab__status" role="status">{{ result }}</p>
        <div class="linear-system-lab__actions">
          <ParameterControl :id="inputId" :symbol="trial.symbol" :name="trial.name" :model-value="currentValue"
            :min="sliderMin" :max="sliderMax" :step="step" :show-readout="false" @update:model-value="setValue" />
          <button type="button" class="btn btn-ghost linear-system-lab__next" :aria-disabled="!visited" @click="advance">
            <template v-if="last">Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
            <template v-else>Volgende <PhArrowRight aria-hidden="true" /></template>
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.linear-system-lab {
  --system-first: var(--color-digital);
  --system-second: var(--color-presentation);
  display: grid;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  grid-template-columns: minmax(0, 1.65fr) minmax(275px, 1fr);
  gap: clamp(8px, 2.4vw, 36px);
  align-items: center;
  color: var(--color-ink);
  font-size: clamp(15px, 1.7vw, 24px);
  line-height: 1.23;
}
.linear-system-lab__visual {
  display: grid;
  min-width: 0;
  min-height: 0;
  align-self: stretch;
}
.linear-system-lab__plane {
  position: relative;
  display: grid;
  min-width: 0;
  min-height: 0;
}
.linear-system-lab__plane .linear-system-figure {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-height: 660px;
}
.linear-system-lab__work {
  display: grid;
  gap: clamp(4px, 1.5dvh, 18px);
  min-width: 0;
}
.linear-system-lab__system {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .1em 1em;
  min-width: 0;
}
.linear-system-lab__formula {
  display: flex;
  align-items: center;
  gap: .35em;
  min-width: 0;
  margin: 0;
  font-size: clamp(20px, 2.4vw, 36px);
  font-weight: 650;
  line-height: 1.15;
  white-space: nowrap;
}
.linear-system-lab__sample {
  flex: 0 0 auto;
  width: 1.1em;
  border-top: 4px solid var(--system-first);
}
.linear-system-lab__formula[data-line='second'] .linear-system-lab__sample { border-color: var(--system-second); }
.linear-system-lab__choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2px 6px;
}
.linear-system-lab .linear-system-lab__choices .btn {
  min-height: 44px;
  padding: 3px 6px 5px;
  font-size: clamp(13px, 1.35vw, 20px);
  line-height: 1.08;
  text-align: start;
}
.linear-system-lab__reference {
  display: flex;
  align-items: center;
  gap: .35em;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(12px, 1.15vw, 16px);
  font-weight: 600;
  line-height: 1.15;
}
.linear-system-lab__dash {
  flex: 0 0 auto;
  width: 1.5em;
  border-top: 3px dashed var(--color-ink-soft);
}
.linear-system-lab__status {
  min-height: 2.3em;
  margin: 0;
  font-weight: 650;
}
.linear-system-lab__actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
}
.linear-system-lab__actions > .btn { min-height: 44px; padding-block: 4px 8px; }
.linear-system-lab__next[aria-disabled='true'] { visibility: hidden; }
.linear-system-lab__actions :deep(.parameter-control__controls) { gap: clamp(4px, .7vw, 12px); }
.linear-system-lab__actions :deep(.parameter-control__button) { width: 44px; height: 44px; }
@media (max-height: 560px) {
  .linear-system-lab__work { gap: 2px; }
  .linear-system-lab__reference { font-size: 11.5px; }
}
</style>
