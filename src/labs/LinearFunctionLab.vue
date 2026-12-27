<script setup>
import { computed, ref, useId, watch } from 'vue'
import MathText from '../guided/MathText.vue'
import LabSteps from './LabSteps.vue'
import LinearFunctionScene from './LinearFunctionScene.vue'
import LinearSignTable from './LinearSignTable.vue'
import ParameterControl from './ParameterControl.vue'
import ValueTable from './ValueTable.vue'
import { labTypes } from './kinds.js'
import { formatDecimal } from './plot.js'
import { labSteps } from './steps.js'
import {
  formatLinearCalculation, formatLinearExpression, formatLinearFormula, formatLinearSignTable,
  formatLinearZero, linearProbeValues, linearSign, linearTable, linearTrend, linearValue,
  linearZeroPointLabel, linearZeroSentence,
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
  if (activeStep.value === 'vraag') return 'Verander één parameter.'
  if (activeStep.value === 'kenmerken') return 'Kies een kenmerk en verklaar het.'
  if (activeStep.value === 'tabel') return 'Kies x en volg de berekening.'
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
const zeroLabel = computed(() => linearZeroPointLabel(aValue.value, bValue.value))

const trendText = computed(() => {
  if (trend.value === 'stijgend') return 'De rechte stijgt.'
  if (trend.value === 'dalend') return 'De rechte daalt.'
  return 'De grafiek is een constante functie.'
})
const interceptText = computed(() => `De grafiek snijdt de y-as in S(0; ${formatDecimal(bValue.value)}).`)
const zeroText = computed(() => linearZeroSentence(aValue.value, bValue.value))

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

const tableRows = computed(() => linearTable(aValue.value, bValue.value, props.tableValues))

// Vergelijk telkens met de vorige proef. Ook na een wissel van a naar b
// verschillen de twee getekende rechten dan in precies één parameter.
const previousLine = ref(null)
watch([aValue, bValue], (_, [a, b]) => {
  previousLine.value = activeStep.value === 'vraag' ? { a, b } : null
})
const comparison = computed(() => {
  if (!previousLine.value) return ''
  const { a, b } = previousLine.value
  const delta = bValue.value - b
  const effect = delta === 0
    ? 'Het snijpunt met de y-as blijft gelijk.'
    : `Zelfde helling, ${formatDecimal(Math.abs(delta))} ${delta > 0 ? 'omhoog' : 'omlaag'}.`
  return `Streeplijn: ${formatLinearFormula(a, b)}. ${effect}`
})
const probes = computed(() => linearProbeValues(props.aMin, props.aMax, props.bMin, props.bMax))
const vraagStatusA = computed(() => {
  const effect = trend.value === 'stijgend'
    ? 'de rechte stijgt.'
    : trend.value === 'dalend' ? 'de rechte daalt.' : 'de rechte is constant.'
  return `a = ${formatDecimal(aValue.value)}: ${effect}`
})
const vraagStatusB = computed(() =>
  `b = ${formatDecimal(bValue.value)}: de rechte snijdt de y-as in (0; ${formatDecimal(bValue.value)}).`)
const vraagDescription = computed(() => `${vraagStatusA.value} ${vraagStatusB.value}`)

function isActiveValue(current, value) {
  return Math.abs(Number(current) - Number(value)) < 1e-9
}

// Kenmerken: elk kenmerk is klikbaar en licht bij de bijbehorende plek op de
// grafiek op. Alle waarden volgen de gekozen a en b.
const activeFeature = ref('trend')
const features = computed(() => [
  { id: 'trend', className: 'lab-trend', text: trendText.value },
  { id: 'intercept', className: 'lab-intercept', text: interceptText.value },
  { id: 'zero', className: 'lab-zero', text: zeroText.value },
  { id: 'sign', className: 'lab-sign', text: signText.value },
])
const activeFeatureText = computed(() =>
  features.value.find(feature => feature.id === activeFeature.value)?.text ?? '')
const featureDetail = computed(() => {
  const a = aValue.value
  const b = bValue.value
  if (activeFeature.value === 'trend') {
    if (a > 0) return `a = ${formatDecimal(a)} > 0, dus de rechte stijgt.`
    if (a < 0) return `a = ${formatDecimal(a)} < 0, dus de rechte daalt.`
    return 'a = 0, dus de rechte is horizontaal.'
  }
  if (activeFeature.value === 'intercept') {
    if (b === 0 && a !== 0) {
      return `${formatLinearCalculation(a, b, 0)} · Hier snijdt de rechte zowel de y-as als de x-as.`
    }
    return formatLinearCalculation(a, b, 0)
  }
  if (activeFeature.value === 'zero') {
    if (!a) {
      return b === 0
        ? '0 = 0 geldt voor elke x.'
        : `0 = ${formatDecimal(b)} heeft geen oplossing.`
    }
    const equation = `0 = ${formatLinearExpression(a, b)}, dus x = ${formatLinearZero(a, b)}.`
    return b === 0
      ? `${equation} Dat is meteen het snijpunt met de y-as.`
      : equation
  }
  return formatLinearSignTable(a, b)
})

// Tabel: klik of tik een x-waarde aan. De kolom licht op, de bijbehorende
// berekening en het punt op de grafiek volgen onmiddellijk.
const initialX = () => {
  const values = Array.isArray(props.tableValues) ? props.tableValues : []
  if (values.some(value => Math.abs(Number(value)) < 1e-9)) return 0
  return values.length ? Number(values[0]) : 0
}
const selectedX = ref(initialX())
watch(() => props.tableValues, values => {
  if (!Array.isArray(values) || !values.length) return
  if (!values.some(value => Math.abs(Number(value) - selectedX.value) < 1e-9)) selectedX.value = initialX()
})
const selectedY = computed(() => linearValue(aValue.value, bValue.value, selectedX.value))
const selectedPointLabel = computed(() => `(${formatDecimal(selectedX.value)}; ${formatDecimal(selectedY.value)})`)
const selectedVisible = computed(() =>
  within(selectedX.value, props.domain) && within(selectedY.value, props.range))
const calculationText = computed(() => formatLinearCalculation(aValue.value, bValue.value, selectedX.value))
const tableNote = computed(() => {
  if (!selectedVisible.value) return `Het punt ${selectedPointLabel.value} valt buiten het bereik.`
  if (Math.abs(selectedY.value) < 1e-9) return 'Hier is f(x) = 0: dit is het snijpunt met de x-as.'
  return `Het punt ${selectedPointLabel.value} ligt op de rechte.`
})
const tableDescription = computed(() =>
  `${tableNote.value} De berekening is ${calculationText.value}.`)
const highlightRow = row => Math.abs(Number(row.x) - selectedX.value) < 1e-9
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
          <LinearFunctionScene v-if="activeStep === 'grafiek'"
            :a="aValue" :b="bValue" :domain="domain" :range="range"
            :description="`${interceptText} ${zeroText}`" />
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
        class="lab-panel lab-panel--vraag lab-panel--vraagtekst lab-panel--investigate">
        <div class="lab-visual lab-visual--scene lab-visual--vraag">
          <LinearFunctionScene v-if="activeStep === 'vraag'"
            :a="aValue" :b="bValue"
            :domain="domain" :range="range"
            focus="intercept"
            :reference="previousLine"
            :description="vraagDescription" />
        </div>

        <div class="lab-investigate__body">
          <slot name="prompt" />

          <div class="lab-probes">
            <div class="lab-probe" data-probe="a">
              <span class="lab-probe__symbol" aria-hidden="true">a</span>
              <div class="lab-probe__buttons" role="group" aria-label="Kies een waarde voor a">
                <button
                  v-for="value in probes.a"
                  :key="`a-${value}`"
                  type="button"
                  class="lab-probe__button"
                  :data-probe-value="value"
                  :aria-label="`a = ${formatDecimal(value)}`"
                  :aria-pressed="isActiveValue(aValue, value) ? 'true' : 'false'"
                  @click="aValue = value">{{ formatDecimal(value) }}</button>
              </div>
              <span class="lab-probe__status" data-status="a" aria-live="polite">{{ vraagStatusA }}</span>
            </div>

            <div class="lab-probe" data-probe="b">
              <span class="lab-probe__symbol" aria-hidden="true">b</span>
              <div class="lab-probe__buttons" role="group" aria-label="Kies een waarde voor b">
                <button
                  v-for="value in probes.b"
                  :key="`b-${value}`"
                  type="button"
                  class="lab-probe__button"
                  :data-probe-value="value"
                  :aria-label="`b = ${formatDecimal(value)}`"
                  :aria-pressed="isActiveValue(bValue, value) ? 'true' : 'false'"
                  @click="bValue = value">{{ formatDecimal(value) }}</button>
              </div>
              <span class="lab-probe__status" data-status="b" aria-live="polite">{{ vraagStatusB }}</span>
            </div>
          </div>

          <p v-if="comparison" class="lab-reference-note" aria-live="polite">{{ comparison }}</p>
        </div>
      </div>

      <div v-show="activeStep === 'kenmerken'"
        :id="panelId('kenmerken')" role="tabpanel" :aria-labelledby="tabId('kenmerken')"
        class="lab-panel lab-panel--details lab-panel--kenmerken">
        <div class="lab-visual lab-visual--scene lab-visual--kenmerken">
          <LinearFunctionScene v-if="activeStep === 'kenmerken'"
            :a="aValue" :b="bValue"
            :domain="domain" :range="range"
            :focus="activeFeature"
            :description="activeFeatureText" />
        </div>

        <div class="lab-kenmerken__body">
          <div class="lab-features" role="group" aria-label="Kies een kenmerk om het op de grafiek te zien">
            <button
              v-for="feature in features"
              :key="feature.id"
              type="button"
              class="lab-feature"
              :class="{ 'lab-feature--active': activeFeature === feature.id }"
              :data-feature="feature.id"
              :aria-pressed="activeFeature === feature.id ? 'true' : 'false'"
              @click="activeFeature = feature.id">
              <span :class="feature.className">{{ feature.text }}</span>
            </button>
          </div>
          <LinearSignTable v-if="activeFeature === 'sign' && !signs.constant"
            :zero="zeroLabel" :left="signs.left" :right="signs.right" :description="featureDetail" />
          <p v-else class="lab-feature-detail" aria-live="polite">{{ featureDetail }}</p>
        </div>
      </div>

      <div v-show="activeStep === 'tabel'"
        :id="panelId('tabel')" role="tabpanel" :aria-labelledby="tabId('tabel')"
        class="lab-panel lab-panel--tabel">
        <div class="lab-visual lab-visual--scene lab-visual--tabel">
          <LinearFunctionScene v-if="activeStep === 'tabel'"
            :a="aValue" :b="bValue"
            :domain="domain" :range="range"
            focus="point"
            :x="selectedX"
            :description="tableDescription" />
        </div>

        <div class="lab-table__body">
          <ValueTable
            :rows="tableRows"
            x-label="x"
            y-label="f(x)"
            :highlight="highlightRow">
            <template #x="{ row, label }">
              <button type="button" class="lab-x-choice" :data-x="row.x"
                :aria-label="`x = ${label}`" :aria-pressed="highlightRow(row)"
                @click="selectedX = Number(row.x)">{{ label }}</button>
            </template>
          </ValueTable>

          <p class="lab-calculation" aria-live="polite">{{ calculationText }}</p>
          <p class="lab-table-note" :class="{ 'lab-table-note--outside': !selectedVisible }">{{ tableNote }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
