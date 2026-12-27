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
  formatInverseProduct, inverseStepTitle, inverseTable, inverseValue,
} from './inverse-proportion.js'

const props = defineProps({
  c: { type: Number, default: labTypes['inverse-proportion'].defaults.c },
  x: { type: Number, default: labTypes['inverse-proportion'].defaults.x },
  xMin: { type: Number, default: labTypes['inverse-proportion'].defaults.xMin },
  xMax: { type: Number, default: labTypes['inverse-proportion'].defaults.xMax },
  step: { type: Number, default: labTypes['inverse-proportion'].defaults.step },
  domain: { type: Array, default: () => [...labTypes['inverse-proportion'].defaults.domain] },
  range: { type: Array, default: () => [...labTypes['inverse-proportion'].defaults.range] },
  symbolX: { type: String, default: labTypes['inverse-proportion'].defaults.symbolX },
  symbolY: { type: String, default: labTypes['inverse-proportion'].defaults.symbolY },
  nameX: { type: String, default: labTypes['inverse-proportion'].defaults.nameX },
  nameY: { type: String, default: labTypes['inverse-proportion'].defaults.nameY },
  unitX: { type: String, default: labTypes['inverse-proportion'].defaults.unitX },
  unitY: { type: String, default: labTypes['inverse-proportion'].defaults.unitY },
  xLabel: { type: String, default: labTypes['inverse-proportion'].defaults.xLabel },
  yLabel: { type: String, default: labTypes['inverse-proportion'].defaults.yLabel },
  tableValues: { type: Array, default: () => [...labTypes['inverse-proportion'].defaults.tableValues] },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title'])

const prefix = useId()
const xInputId = `${prefix}-x`
const formulaId = `${prefix}-formula`

const steps = computed(() => labSteps('inverse-proportion', props.showPrompt))
const activeStep = ref('grafiek')
const tabId = id => `${prefix}-tab-${id}`
const panelId = id => `${prefix}-panel-${id}`
const stepsLabel = computed(() => (props.nameY && props.nameX
  ? `Labonderdelen van ${props.nameY} en ${props.nameX}`
  : 'Labonderdelen'))

const stepTitle = computed(() => inverseStepTitle(activeStep.value, {
  heading: props.heading,
  nameX: props.nameX,
  nameY: props.nameY,
}))
watch(stepTitle, title => emit('update:title', title), { immediate: true })
watch(() => props.showPrompt, show => {
  if (!show && activeStep.value === 'vraag') activeStep.value = 'grafiek'
})

const xValue = ref(props.x)
watch(() => props.x, value => { xValue.value = value })

const currentY = computed(() => inverseValue(props.c, xValue.value))
const formulaText = computed(() => `\\(${props.symbolY} = \\dfrac{${formatDecimal(props.c)}}{${props.symbolX}}\\)`)

function formatQuantity(symbol, value, unit) {
  const numberText = formatDecimal(value)
  const safeNumber = numberText === '' ? '–' : numberText
  return `${symbol} = ${safeNumber}${unit ? ` ${unit}` : ''}`
}

const currentXText = computed(() => formatQuantity(props.symbolX, xValue.value, props.unitX))
const currentYText = computed(() => formatQuantity(props.symbolY, currentY.value, props.unitY))
const productText = computed(() => formatInverseProduct(props.c, props.symbolX, props.symbolY))
const trendText = computed(() => `Als ${props.symbolX} groter wordt, wordt ${props.symbolY} kleiner. De grafiek is een hyperbooltak.`)

function within(value, span) {
  if (!Array.isArray(span) || span.length < 2) return false
  const low = Math.min(span[0], span[1])
  const high = Math.max(span[0], span[1])
  return value >= low - 1e-9 && value <= high + 1e-9
}

const currentVisible = computed(() => Number.isFinite(currentY.value)
  && within(xValue.value, props.domain)
  && within(currentY.value, props.range))

const curves = computed(() => [{
  id: 'inverse-proportion',
  fn: value => inverseValue(props.c, value),
}])
const points = computed(() => {
  if (!currentVisible.value) return []
  return [{
    id: 'current',
    x: xValue.value,
    y: currentY.value,
    label: `(${formatDecimal(xValue.value)}; ${formatDecimal(currentY.value)})`,
    color: 'var(--color-presentation)',
  }]
})
const segments = computed(() => {
  if (!currentVisible.value) return []
  const x = xValue.value
  const y = currentY.value
  return [
    { id: 'to-y-axis', x1: 0, y1: y, x2: x, y2: y, dashed: true, color: 'var(--color-presentation)', width: 3 },
    { id: 'to-x-axis', x1: x, y1: 0, x2: x, y2: y, dashed: true, color: 'var(--color-presentation)', width: 3 },
  ]
})

const ariaLabel = computed(() => {
  const xSpan = props.domain.map(formatDecimal).join(' tot ')
  const ySpan = props.range.map(formatDecimal).join(' tot ')
  return `De grafiek van ${productText.value} in een assenstelsel met ${props.xLabel} van ${xSpan} en ${props.yLabel} van ${ySpan}. Bij ${currentXText.value} hoort ${currentYText.value}.`
})

const tableRows = computed(() => inverseTable(props.c, props.tableValues))
const tableXLabel = computed(() => (props.unitX ? `${props.symbolX} (${props.unitX})` : props.symbolX))
const tableYLabel = computed(() => (props.unitY ? `${props.symbolY} (${props.unitY})` : props.symbolY))
const highlightRow = computed(() => row => Math.abs(Number(row.x) - xValue.value) < 1e-9)
</script>

<template>
  <section class="inverse-proportion-lab lab-cockpit" :aria-labelledby="formulaId">
    <div class="lab-cockpit__bar">
      <MathText :id="formulaId" class="lab-formula" :text="formulaText" />
      <LabSteps v-model="activeStep" :steps="steps" :id-prefix="prefix" :label="stepsLabel" />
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
            :segments="segments"
            :x-label="xLabel"
            :y-label="yLabel"
            :aria-label="ariaLabel" />
        </div>

        <div class="lab-controls">
          <p class="lab-current">
            <span>{{ currentXText }}</span>
            <span aria-hidden="true"> · </span>
            <span>{{ currentYText }}</span>
          </p>
          <ParameterControl
            :id="xInputId"
            :symbol="symbolX"
            :name="nameX"
            :unit="unitX"
            :model-value="xValue"
            :min="xMin"
            :max="xMax"
            :step="step"
            @update:model-value="xValue = $event" />
        </div>
      </div>

      <div v-if="showPrompt" v-show="activeStep === 'vraag'"
        :id="panelId('vraag')" role="tabpanel" :aria-labelledby="tabId('vraag')"
        class="lab-panel lab-panel--vraag lab-panel--vraagtekst">
        <slot name="prompt" />
      </div>

      <div v-show="activeStep === 'verband'"
        :id="panelId('verband')" role="tabpanel" :aria-labelledby="tabId('verband')"
        class="lab-panel lab-panel--details lab-panel--verband">
        <p class="lab-product">{{ productText }}</p>
        <p class="lab-trend">{{ trendText }}</p>
      </div>

      <div v-show="activeStep === 'tabel'"
        :id="panelId('tabel')" role="tabpanel" :aria-labelledby="tabId('tabel')"
        class="lab-panel lab-panel--tabel">
        <ValueTable :rows="tableRows"
          :x-label="tableXLabel" :y-label="tableYLabel" :highlight="highlightRow" />
      </div>
    </div>
  </section>
</template>
