<script setup>
import { computed, ref, useId, watch } from 'vue'
import MathText from '../guided/MathText.vue'
import CoordinatePlane from './CoordinatePlane.vue'
import LabSteps from './LabSteps.vue'
import ParameterControl from './ParameterControl.vue'
import ValueTable from './ValueTable.vue'
import { labTypes } from './kinds.js'
import { formatDecimal } from './plot.js'
import { labSteps } from './steps.js'
import {
  formatLinearFormula, linearSign, linearTable, linearTrend, linearValue, linearZero,
} from './linear-function.js'

const props = defineProps({
  a: { type: Number, default: labTypes['linear-function'].defaults.a },
  b: { type: Number, default: labTypes['linear-function'].defaults.b },
  aMin: { type: Number, default: labTypes['linear-function'].defaults.aMin },
  aMax: { type: Number, default: labTypes['linear-function'].defaults.aMax },
  bMin: { type: Number, default: labTypes['linear-function'].defaults.bMin },
  bMax: { type: Number, default: labTypes['linear-function'].defaults.bMax },
  step: { type: Number, default: labTypes['linear-function'].defaults.step },
  domain: { type: Array, default: () => [...labTypes['linear-function'].defaults.domain] },
  range: { type: Array, default: () => [...labTypes['linear-function'].defaults.range] },
  tableValues: { type: Array, default: () => [...labTypes['linear-function'].defaults.tableValues] },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title'])

const prefix = useId()
const aInputId = `${prefix}-a`
const bInputId = `${prefix}-b`
const formulaId = `${prefix}-formula`

const steps = computed(() => labSteps('linear-function', props.showPrompt))
const activeStep = ref('grafiek')
const tabId = id => `${prefix}-tab-${id}`
const panelId = id => `${prefix}-panel-${id}`

const stepTitle = computed(() => {
  if (activeStep.value === 'vraag') return 'Onderzoeksvraag'
  if (activeStep.value === 'kenmerken') return 'Kenmerken van de rechte'
  if (activeStep.value === 'tabel') return 'Waardentabel'
  return props.heading
})
watch(stepTitle, title => emit('update:title', title), { immediate: true })
watch(() => props.showPrompt, show => {
  if (!show && activeStep.value === 'vraag') activeStep.value = 'grafiek'
})

const aValue = ref(props.a)
const bValue = ref(props.b)
watch(() => props.a, value => { aValue.value = value })
watch(() => props.b, value => { bValue.value = value })

const formula = computed(() => formatLinearFormula(aValue.value, bValue.value))
const formulaText = computed(() => `\\(${formula.value}\\)`)
const trend = computed(() => linearTrend(aValue.value))
const zero = computed(() => linearZero(aValue.value, bValue.value))

const trendText = computed(() => {
  if (trend.value === 'stijgend') return 'De rechte stijgt.'
  if (trend.value === 'dalend') return 'De rechte daalt.'
  return 'De grafiek is een constante functie.'
})
const interceptText = computed(() => `De grafiek snijdt de y-as in S(0; ${formatDecimal(bValue.value)}).`)
const zeroText = computed(() => {
  if (aValue.value === 0) {
    return bValue.value === 0
      ? 'Elke x is een nulpunt.'
      : 'Er is geen nulpunt: de rechte is evenwijdig met de x-as.'
  }
  return `De nulwaarde is x = ${formatDecimal(zero.value)}.`
})

const signs = computed(() => linearSign(aValue.value, bValue.value))
const signText = computed(() => {
  const sign = signs.value
  const label = value => (value === '+' ? 'f(x) > 0' : value === '-' ? 'f(x) < 0' : 'f(x) = 0')
  if (sign.constant) return `Voor elke x is ${label(sign.left)}.`
  return `Links van het nulpunt: ${label(sign.left)}. Rechts: ${label(sign.right)}.`
})

function within(value, span) {
  if (!Array.isArray(span) || span.length < 2) return false
  const low = Math.min(span[0], span[1])
  const high = Math.max(span[0], span[1])
  return value >= low - 1e-9 && value <= high + 1e-9
}

const curves = computed(() => [{
  id: 'linear-function',
  fn: x => linearValue(aValue.value, bValue.value, x),
}])
const points = computed(() => {
  const list = []
  if (within(0, props.domain) && within(bValue.value, props.range)) {
    list.push({
      id: 'y-intercept',
      x: 0,
      y: bValue.value,
      label: `(0; ${formatDecimal(bValue.value)})`,
      color: 'var(--color-digital)',
    })
  }
  if (zero.value !== null && within(zero.value, props.domain) && within(0, props.range)) {
    list.push({
      id: 'zero',
      x: zero.value,
      y: 0,
      label: `(${formatDecimal(zero.value)}; 0)`,
      color: 'var(--color-presentation)',
    })
  }
  return list
})

const ariaLabel = computed(() => {
  const xSpan = props.domain.map(formatDecimal).join(' tot ')
  const ySpan = props.range.map(formatDecimal).join(' tot ')
  return `De grafiek van ${formula.value} in een assenstelsel met x van ${xSpan} en y van ${ySpan}. ${interceptText.value} ${zeroText.value}`
})
const tableRows = computed(() => linearTable(aValue.value, bValue.value, props.tableValues))
</script>

<template>
  <section class="function-lab lab-cockpit" :aria-labelledby="formulaId">
    <div class="lab-cockpit__bar">
      <MathText :id="formulaId" class="lab-formula" :text="formulaText" />
      <LabSteps v-model="activeStep" :steps="steps" :id-prefix="prefix" label="Labonderdelen van de eerstegraadsfunctie" />
    </div>

    <div class="lab-cockpit__stage">
      <div v-show="activeStep === 'grafiek'"
        :id="panelId('grafiek')" role="tabpanel" :aria-labelledby="tabId('grafiek')"
        class="lab-panel lab-panel--grafiek">
        <div class="lab-visual">
          <CoordinatePlane
            class="coordinate-plane--lab coordinate-plane--b2"
            :domain="domain"
            :range="range"
            :curves="curves"
            :points="points"
            :aria-label="ariaLabel" />
        </div>

        <div class="lab-controls">
          <ParameterControl
            :id="aInputId"
            symbol="a"
            name="richtingscoëfficiënt"
            :model-value="aValue"
            :min="aMin"
            :max="aMax"
            :step="step"
            @update:model-value="aValue = $event" />
          <ParameterControl
            :id="bInputId"
            symbol="b"
            name="snijpunt met de y-as"
            :model-value="bValue"
            :min="bMin"
            :max="bMax"
            :step="step"
            @update:model-value="bValue = $event" />
        </div>
      </div>

      <div v-if="showPrompt" v-show="activeStep === 'vraag'"
        :id="panelId('vraag')" role="tabpanel" :aria-labelledby="tabId('vraag')"
        class="lab-panel lab-panel--vraag lab-panel--vraagtekst">
        <slot name="prompt" />
      </div>

      <div v-show="activeStep === 'kenmerken'"
        :id="panelId('kenmerken')" role="tabpanel" :aria-labelledby="tabId('kenmerken')"
        class="lab-panel lab-panel--details lab-panel--kenmerken">
        <ul class="lab-observations">
          <li class="lab-trend">{{ trendText }}</li>
          <li class="lab-intercept">{{ interceptText }}</li>
          <li class="lab-zero">{{ zeroText }}</li>
          <li class="lab-sign">{{ signText }}</li>
        </ul>
      </div>

      <div v-show="activeStep === 'tabel'"
        :id="panelId('tabel')" role="tabpanel" :aria-labelledby="tabId('tabel')"
        class="lab-panel lab-panel--tabel">
        <ValueTable :rows="tableRows" x-label="x" y-label="f(x)" />
      </div>
    </div>
  </section>
</template>
