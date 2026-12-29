<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowRight, PhArrowCounterClockwise } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import ParameterControl from './ParameterControl.vue'
import QuadraticFigure from './QuadraticFigure.vue'
import { formatDecimal } from './plot.js'
import { quadraticFormula, quadraticObservation, quadraticTrials } from './quadratic-function.js'

// Deze proef varieert alleen a; p en q worden per les vastgelegd.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  p: { type: Number, default: labTypes['quadratic-function'].defaults.p },
  q: { type: Number, default: labTypes['quadratic-function'].defaults.q },
  domain: { type: Array, default: () => labTypes['quadratic-function'].defaults.domain },
  range: { type: Array, default: () => labTypes['quadratic-function'].defaults.range },
})
const emit = defineEmits(['update:title', 'focus-heading'])
const inputId = `${useId()}-a`
const trialIndex = ref(0)
const trial = computed(() => quadraticTrials[trialIndex.value])
const a = ref(1)
const answer = ref(null)
const visited = ref(false)
const testing = computed(() => answer.value !== null)
const last = computed(() => trialIndex.value === quadraticTrials.length - 1)
const title = computed(() => testing.value ? `Test bij ${inlineMath(`a=${trial.value.target}`)}.` : trial.value.question)
const formula = computed(() => inlineMath(quadraticFormula(a.value, props.p, props.q)))
const valueText = computed(() => `a = ${formatDecimal(a.value).replace('-', '−')}`)
const result = computed(() => {
  if (!testing.value) return ''
  if (a.value === 1) return 'Dalparabool. Dit is de beginstand.'
  const observation = quadraticObservation(a.value)
  if (a.value !== trial.value.target) return observation
  return `${answer.value === trial.value.answer ? 'Juist!' : 'Niet juist.'} ${observation}`
})
watch(title, text => emit('update:title', text), { immediate: true })
function setCoefficient(value) {
  a.value = value
  if (value === trial.value.target) visited.value = true
}
async function choose(index) {
  answer.value = index
  await nextTick()
  emit('focus-heading')
}
async function advance() {
  if (!visited.value) return
  trialIndex.value = last.value ? 0 : trialIndex.value + 1
  a.value = 1
  answer.value = null
  visited.value = false
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="quadratic-lab" :data-phase="testing ? 'test' : 'predict'" :data-trial="trial.id">
    <div class="quadratic-lab__visual">
      <div class="quadratic-lab__plane">
        <QuadraticFigure :p="p" :q="q" :domain="domain" :range="range" :a="a" :reference="testing ? 1 : null" />
      </div>
      <p class="quadratic-lab__key" :class="{ 'quadratic-lab__key-hidden': !testing }">
        <span>{{ valueText }}</span>
        <span :class="{ 'quadratic-lab__key-hidden': a === 1 }">Streep: <span class="quadratic-lab__nowrap">a = 1</span></span>
      </p>
    </div>
    <div class="quadratic-lab__work">
      <MathText :text="formula" class="quadratic-lab__formula" />
      <div v-if="!testing" class="quadratic-lab__choices" role="group" :aria-label="trial.question">
        <button v-for="(choice, i) in trial.choices" :key="choice" type="button" class="btn btn-ghost"
          :data-prediction="i" @click="choose(i)">{{ choice }}</button>
      </div>
      <template v-else>
        <p class="quadratic-lab__status" role="status">{{ result }}</p>
        <div class="quadratic-lab__actions">
          <ParameterControl :id="inputId" symbol="a" name="coëfficiënt" :model-value="a" :min="-2" :max="2" :step="0.5"
            :show-readout="false" @update:model-value="setCoefficient" />
          <button type="button" class="btn btn-ghost quadratic-lab__next" :aria-disabled="!visited" @click="advance">
            <template v-if="last">Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
            <template v-else>Volgende <PhArrowRight aria-hidden="true" /></template>
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.quadratic-lab {
  display: grid;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  grid-template-columns: minmax(0, 1.65fr) minmax(275px, 1fr);
  gap: clamp(8px, 2.4vw, 36px);
  align-items: center;
  font-size: clamp(15px, 1.7vw, 24px);
  line-height: 1.23;
}
.quadratic-lab__visual { display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 2px; min-width: 0; min-height: 0; align-self: stretch; }
.quadratic-lab__plane { display: grid; place-items: center; position: relative; min-width: 0; min-height: 0; }
.quadratic-lab__plane .quadratic-figure { position: absolute; width: 100%; height: 100%; max-height: 660px; }
.quadratic-lab__work { display: grid; gap: clamp(4px, 1.5dvh, 18px); min-width: 0; }
.quadratic-lab__formula { font-size: clamp(21px, 2.9vw, 41px); font-weight: 650; white-space: nowrap; }
.quadratic-lab__key { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: .16em 1em; font-weight: 650; }
.quadratic-lab__nowrap { white-space: nowrap; }
.quadratic-lab__key-hidden { visibility: hidden; }
.quadratic-lab p { margin: 0; }
.quadratic-lab__status { min-height: 2.46em; font-weight: 650; }
.quadratic-lab__actions { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center; }
.quadratic-lab__choices { display: grid; grid-template-columns: repeat(2, minmax(0, max-content)); gap: 0 7px; }
.quadratic-lab__actions > .btn, .quadratic-lab__choices .btn { min-height: 44px; padding-block: 4px 8px; }
.quadratic-lab__next[aria-disabled='true'] { visibility: hidden; }
.quadratic-lab__actions :deep(.parameter-control__controls) { gap: clamp(4px, .7vw, 12px); }
.quadratic-lab__actions :deep(.parameter-control__button) { width: 44px; height: 44px; }
</style>
