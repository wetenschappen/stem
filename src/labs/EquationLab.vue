<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { PhArrowRight, PhArrowCounterClockwise } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import EquationFigure from './EquationFigure.vue'
import { labTypes } from './kinds.js'
import {
  equationLatex, equationRun, inlineMath, numberLatex, operationChoices, operationMath, operationTarget, substitution,
} from './equations.js'

defineOptions({ inheritAttrs: false })
const props = defineProps({
  problems: { type: Array, default: () => labTypes.equations.defaults.problems },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const activeProblem = ref(0)
const activeStep = ref(0)
const phase = ref('choose')
const wrong = ref(null)
const original = computed(() => props.problems[activeProblem.value])
const run = computed(() => equationRun(original.value))
const step = computed(() => run.value.steps[activeStep.value])
const lastStep = computed(() => activeStep.value === run.value.steps.length - 1)
const choices = computed(() => operationChoices(step.value.operation, activeProblem.value + activeStep.value))
const checking = computed(() => phase.value === 'check' || phase.value === 'checked')
const equation = computed(() => checking.value ? original.value : phase.value === 'applied' ? step.value.after : step.value.before)
const checkRows = computed(() => [
  { key: 'left', label: 'Linkerlid', ...substitution(original.value.left, run.value.solution) },
  { key: 'right', label: 'Rechterlid', ...substitution(original.value.right, run.value.solution) },
])
function checkFormula(row) {
  const result = numberLatex(row.result)
  const suffix = phase.value === 'checked' && row.expression !== result ? `=${result}` : ''
  return inlineMath(row.expression + suffix)
}
const feedback = computed(() => {
  if (wrong.value === 'one') return 'Bewerk beide leden, niet één.'
  if (wrong.value === 'opposite') {
    return step.value.operation.kind === 'divide'
      ? 'Gelijkwaardig, maar dan staat er −x.'
      : 'Gelijkwaardig, maar de term blijft staan.'
  }
  return ''
})
const title = computed(() => {
  if (phase.value === 'choose') return operationTarget(step.value.operation)
  if (phase.value === 'applied') return lastStep.value ? 'Daar staat x alleen.' : 'Bekijk de nieuwe gelijkheid.'
  if (phase.value === 'check') return 'Controleer door in te vullen.'
  return 'De twee leden zijn gelijk.'
})
watch(title, text => emit('update:title', text), { immediate: true })

async function show(next) {
  wrong.value = null
  phase.value = next
  await nextTick()
  emit('focus-heading')
}
function choose(id) {
  if (phase.value !== 'choose') return
  if (id === 'both') show('applied')
  else wrong.value = id
}
function advance() {
  if (lastStep.value) show('check')
  else {
    activeStep.value++
    show('choose')
  }
}
function start(index) {
  activeProblem.value = index
  activeStep.value = 0
  show('choose')
}
</script>

<template>
  <div class="equation-lab" role="group" aria-label="Oefen een vergelijking stap voor stap" :data-phase="phase">
    <div class="equation-lab__visual">
      <p class="equation-lab__progress">Opgave {{ activeProblem + 1 }} van {{ problems.length }}</p>
      <template v-if="phase === 'applied'">
        <p class="equation-lab__previous"><MathText :text="inlineMath(equationLatex(step.before))" /></p>
        <p><MathText :text="inlineMath(operationMath(step.operation))" /> aan beide leden.</p>
      </template>
      <EquationFigure :equation="equation" />
      <p v-if="checking" class="equation-lab__substitute">Vul <MathText :text="inlineMath(`x=${numberLatex(run.solution)}`)" /> in.</p>
    </div>

    <div class="equation-lab__work">
      <template v-if="phase === 'choose'">
        <ol class="equation-lab__choices" aria-label="Kies de bewerking">
          <li v-for="(choice, index) in choices" :key="choice.id">
            <button type="button" class="equation-lab__choice" :class="{ 'equation-lab__choice--incorrect': wrong === choice.id }"
              :data-operation="choice.id" @click="choose(choice.id)">
              <span class="equation-lab__index" aria-hidden="true">{{ index + 1 }}</span>
              <MathText :text="choice.text" />
              <span v-if="wrong === choice.id" class="equation-lab__cross" aria-hidden="true">×</span>
            </button>
          </li>
        </ol>
        <p class="equation-lab__feedback" role="status">{{ feedback }}</p>
      </template>
      <div v-else-if="phase === 'applied'" class="equation-lab__actions">
        <button type="button" class="btn btn-ghost" @click="advance">
          {{ lastStep ? 'Controleer' : 'Volgende stap' }} <PhArrowRight aria-hidden="true" />
        </button>
      </div>
      <template v-else>
        <dl class="equation-lab__check">
          <div v-for="row in checkRows" :key="row.key" :data-side="row.key">
            <dt>{{ row.label }}</dt>
            <dd><MathText :text="checkFormula(row)" /></dd>
          </div>
        </dl>
        <div class="equation-lab__actions">
          <button v-if="phase === 'check'" type="button" class="btn btn-ghost" @click="show('checked')">Reken uit <PhArrowRight aria-hidden="true" /></button>
          <template v-else>
            <button type="button" class="btn btn-ghost" @click="start(activeProblem)"><PhArrowCounterClockwise aria-hidden="true" /> Opnieuw</button>
            <button v-if="problems.length > 1" type="button" class="btn btn-ghost" @click="start((activeProblem + 1) % problems.length)">
              Opgave {{ (activeProblem + 1) % problems.length + 1 }} <PhArrowRight aria-hidden="true" />
            </button>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.equation-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-content: center;
  align-items: center;
  gap: clamp(6px, 2dvh, 30px) clamp(18px, 4vw, 65px);
  min-width: 0;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.25;
}
.equation-lab__visual, .equation-lab__work { min-width: 0; }
.equation-lab__visual { display: grid; justify-items: center; gap: .2em; text-align: center; }
.equation-lab__work { display: grid; align-content: start; gap: .2em; }
.equation-lab p, .equation-lab dl, .equation-lab dd { margin: 0; }
.equation-lab__progress { font-weight: 650; }
.equation-lab__previous { font-size: 1.15em; }
.equation-lab__choices { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.equation-lab__choice {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 1.15em minmax(0, 1fr) 1em;
  align-items: center;
  gap: .45em;
  width: 100%;
  min-height: 44px;
  padding: .18em .25em .18em 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
}
.equation-lab__choice::before { position: absolute; inset: .15em 0; z-index: -1; content: ''; pointer-events: none; }
.equation-lab__choice:hover::before { background: var(--color-digital-soft); }
.equation-lab__choice--incorrect::before { background: #ffc2c2; }
.equation-lab__choice--incorrect:hover::before { background: #ffc2c2; }
.equation-lab__index { color: var(--color-digital); font-family: var(--abc-marker-font); text-align: center; }
.equation-lab__cross { font-weight: 750; }
.equation-lab__feedback { min-height: 1.25em; font-weight: 650; }
.equation-lab__choices .equation-lab__choice:focus-visible { outline-offset: -2px; }
.equation-lab__check { display: grid; gap: .15em; }
.equation-lab__check > div {
  display: grid;
  grid-template-columns: 6.1em minmax(0, 1fr);
  align-items: center;
  padding-block: .15em;
  border-bottom: 1px solid var(--abc-rule);
}
.equation-lab__check dt { font-weight: 650; }
.equation-lab__check dd { padding-block: .18em; line-height: 1.6; min-width: 0; }
.equation-lab__actions { display: flex; flex-wrap: wrap; gap: .3em 1em; }
.equation-lab__actions .btn { flex: 0 0 auto; }
</style>
