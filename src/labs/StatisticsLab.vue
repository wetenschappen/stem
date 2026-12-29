<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import DotPlot from './DotPlot.vue'
import LabSteps from './LabSteps.vue'
import { labTypes } from './kinds.js'
import { formatDecimal } from './plot.js'
import { changeExplanation, describeSample, formatStatistic, statisticsPrediction } from './statistics.js'

const props = defineProps({
  values: { type: Array, default: () => [...labTypes.statistics.defaults.values] },
  domain: { type: Array, default: () => [...labTypes.statistics.defaults.domain] },
  axisLabel: { type: String, default: labTypes.statistics.defaults.axisLabel },
  changeIndex: { type: Number, default: labTypes.statistics.defaults.changeIndex },
  alternatives: { type: Array, default: () => [...labTypes.statistics.defaults.alternatives] },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const steps = [
  { id: 'gegevens', label: 'Gegevens' },
  { id: 'frequenties', label: 'Tabel', title: 'Tel hoe vaak elke waarde voorkomt.' },
  { id: 'vergelijk', label: 'Vergelijk' },
]
const prefix = useId()
const active = ref(steps[0].id)
const unlocked = ref(1)
const availableSteps = computed(() => steps.slice(0, unlocked.value + 1))
const panelId = id => `${prefix}-panel-${id}`
const prediction = ref(null)
const choice = ref(null)
const originalValue = computed(() => props.values[props.changeIndex])
const choices = computed(() => [originalValue.value, ...props.alternatives])
const selected = computed(() => choice.value ?? originalValue.value)
const current = computed(() => props.values.map((value, index) => index === props.changeIndex ? selected.value : value))
const before = computed(() => describeSample(props.values))
const after = computed(() => describeSample(current.value))
const task = computed(() => statisticsPrediction(props.values, props.changeIndex, props.alternatives))
const testing = computed(() => prediction.value !== null)
const phase = computed(() => active.value === 'vergelijk' ? (testing.value ? 'test' : 'predict') : active.value)
const comparison = computed(() => [
  { id: 'mean', label: 'Gemiddelde' },
  { id: 'median', label: 'Mediaan' },
].map(item => ({
  ...item,
  start: formatStatistic(before.value[item.id]),
  now: formatStatistic(after.value[item.id]),
})))
const verdict = computed(() => {
  if (!testing.value || selected.value === originalValue.value) return ''
  if (selected.value !== task.value.targetValue) return ''
  return prediction.value === task.value.answer ? 'correct' : 'incorrect'
})
const feedback = computed(() => {
  if (active.value !== 'vergelijk' || !testing.value) return ''
  if (selected.value === originalValue.value) {
    return `Beginstand: gemiddelde ${formatStatistic(before.value.mean)}, mediaan ${formatStatistic(before.value.median)}.`
  }
  const explanation = changeExplanation(props.values, props.changeIndex, selected.value)
  if (selected.value !== task.value.targetValue) return explanation
  return `${verdict.value === 'correct' ? 'Juist!' : 'Niet juist.'} ${explanation}`
})
const title = computed(() => {
  if (active.value === 'vergelijk') {
    return testing.value ? `Test ${formatDecimal(originalValue.value)} → ${formatDecimal(task.value.targetValue)}.` : task.value.question
  }
  return steps.find(step => step.id === active.value)?.title ?? props.heading
})
watch(title, text => emit('update:title', text), { immediate: true })

function selectStep(id) {
  const index = availableSteps.value.findIndex(step => step.id === id)
  if (index < 0) return
  active.value = id
  // Toon bij het lezen alleen de eerstvolgende stap. De vergelijking komt
  // beschikbaar zodra leerlingen de frequentietabel hebben geopend.
  unlocked.value = Math.min(steps.length - 1, Math.max(unlocked.value, index + 1))
}
async function choosePrediction(index) {
  if (prediction.value !== null) return
  prediction.value = index
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <section class="statistics-lab" aria-label="Onderzoek een gegevensreeks" :data-phase="phase">
    <LabSteps :model-value="active" :steps="availableSteps" :id-prefix="prefix"
      label="Stappen van het statistieklab" @update:model-value="selectStep" />

    <div v-for="step in availableSteps" v-show="step.id === active" :key="step.id"
      :id="panelId(step.id)" role="tabpanel" :aria-labelledby="`${prefix}-tab-${step.id}`"
      class="statistics-lab__panel" :data-panel="step.id">
      <template v-if="step.id === active">
        <DotPlot :values="current" :domain="domain" :axis-label="axisLabel"
          :highlight-index="active === 'vergelijk' && selected !== originalValue ? changeIndex : -1"
          :show-values="active === 'vergelijk'" />

        <div class="statistics-lab__work">
          <template v-if="active === 'gegevens'">
            <slot v-if="showPrompt" name="prompt" />
            <p v-else>Elke stip is één meting.</p>
          </template>
          <table v-else-if="active === 'frequenties'" class="statistics-lab__table" aria-label="Absolute frequenties">
            <thead>
              <tr><th scope="row">Waarde</th><th v-for="row in after.frequencies" :key="row.value" scope="col">{{ formatDecimal(row.value) }}</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Aantal</th><td v-for="row in after.frequencies" :key="row.value">{{ row.frequency }}</td></tr>
            </tbody>
          </table>
          <template v-else>
            <div v-if="!testing" class="statistics-lab__prediction-choices" role="group" :aria-label="task.question">
              <button v-for="(option, index) in task.choices" :key="option" type="button"
                class="statistics-lab__prediction-choice" :data-prediction="index"
                @click="choosePrediction(index)">{{ option }}</button>
            </div>
            <template v-else>
              <div class="statistics-lab__choices" role="group" :aria-label="`Vervang de waarde ${formatDecimal(originalValue)}`">
                <span aria-hidden="true">{{ formatDecimal(originalValue) }} →</span>
                <button v-for="value in choices" :key="value" type="button" class="statistics-lab__choice"
                  :data-value="value" :aria-pressed="value === selected" @click="choice = value">{{ formatDecimal(value) }}</button>
              </div>
              <p class="statistics-lab__status" role="status" :data-verdict="verdict">{{ feedback }}</p>
              <dl class="statistics-lab__comparison" aria-label="Centrummaten van start tot nu">
                <div v-for="item in comparison" :key="item.id">
                  <dt>{{ item.label }}</dt>
                  <dd><span class="sr-only">Van </span>{{ item.start }} <span aria-hidden="true">→</span><span class="sr-only"> naar </span> <strong :data-stat="item.id">{{ item.now }}</strong></dd>
                </div>
              </dl>
            </template>
          </template>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.statistics-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-rows: auto 1fr;
  align-content: start;
  gap: clamp(5px, 1.5dvh, 18px);
  min-width: 0;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.statistics-lab__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(8px, 3vw, 45px);
  min-width: 0;
}
.statistics-lab__work { display: grid; align-content: start; gap: clamp(4px, 1dvh, 10px); min-width: 0; }
.statistics-lab__work p { margin: 0; }
.statistics-lab__table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.statistics-lab__table th,
.statistics-lab__table td { border-bottom: 1px solid var(--abc-rule); padding: .18em .2em; overflow-wrap: anywhere; }
.statistics-lab__table th[scope='row'] { padding-inline-start: 0; text-align: start; }
.statistics-lab__comparison {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: .6em;
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.statistics-lab__comparison dt { font-weight: 650; }
.statistics-lab__comparison dd { margin: 0; }
.statistics-lab__choices { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; font-weight: 700; }
.statistics-lab__choice {
  min-width: 44px;
  min-height: 44px;
  padding: .2em .5em;
  border: 2px solid var(--abc-rule);
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
.statistics-lab__choice[aria-pressed='true'] { color: var(--color-panel); border-color: var(--color-digital); background: var(--color-digital); }
.statistics-lab__choices .statistics-lab__choice:focus-visible { outline: 3px solid currentColor; outline-offset: -5px; }
.statistics-lab__prediction-choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }
.statistics-lab__prediction-choice {
  min-width: 44px;
  min-height: 44px;
  padding: .18em .4em;
  border: 2px solid var(--abc-rule);
  color: inherit;
  background: transparent;
  font: inherit;
  font-size: clamp(13px, 1.35vw, 19px);
  font-weight: 650;
  line-height: 1.1;
  text-align: start;
  cursor: pointer;
}
.statistics-lab__prediction-choice:hover { background: var(--color-digital-soft); }
.statistics-lab__prediction-choice:focus-visible { outline: 3px solid currentColor; outline-offset: -5px; }
.statistics-lab__status {
  margin: 0;
  min-height: 1.25em;
  font-size: clamp(13px, 1.4vw, 19px);
  font-weight: 650;
  line-height: 1.15;
  overflow-wrap: anywhere;
}
</style>
