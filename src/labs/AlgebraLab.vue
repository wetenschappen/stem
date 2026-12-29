<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import { algebraLatex, checkAlgebraInput } from './algebra.js'

// Eén opgave per keer: de context en/of uitdrukking blijven staan en elke stap
// wordt numeriek gecontroleerd tegen step.expected. Na een fout blijft de
// getypte tekst staan; na een juist antwoord verschijnt de uitleg en bevriest de invoer.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  problems: { type: Array, default: () => labTypes.algebra.defaults.problems },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])
const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`

const problemIndex = ref(0)
const stepIndex = ref(0)
const answer = ref('')
const feedback = ref(null)
const field = ref(null)
const nextButton = ref(null)

const problems = computed(() => props.problems?.length ? props.problems : labTypes.algebra.defaults.problems)
const problem = computed(() => problems.value[Math.min(problemIndex.value, problems.value.length - 1)])
const steps = computed(() => problem.value.steps)
const step = computed(() => steps.value[Math.min(stepIndex.value, steps.value.length - 1)])
const lastStep = computed(() => stepIndex.value >= steps.value.length - 1)
const lastProblem = computed(() => problemIndex.value >= problems.value.length - 1)
const solved = computed(() => feedback.value?.kind === 'correct')
const finished = computed(() => solved.value && lastStep.value && lastProblem.value)
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const showHint = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct' && Boolean(step.value.hint))
const showExplanation = computed(() => solved.value && Boolean(step.value.explanation))
const nextLabel = computed(() => !lastStep.value ? 'Volgende stap' : !lastProblem.value ? 'Volgende opgave' : 'Opnieuw')

const contextLines = computed(() => {
  const context = problem.value.context
  if (typeof context !== 'string') return []
  return context.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
})
const expression = computed(() => {
  const raw = problem.value.expression
  if (typeof raw !== 'string' || !raw.trim()) return null
  const latex = algebraLatex(raw)
  return latex === null ? raw : inlineMath(latex)
})
const summary = computed(() => {
  const totalSteps = problems.value.reduce((count, item) => count + item.steps.length, 0)
  const problemWord = problems.value.length === 1 ? 'opgave' : 'opgaven'
  const stepWord = totalSteps === 1 ? 'stap' : 'stappen'
  return `Je hebt alle ${problems.value.length} ${problemWord} (${totalSteps} ${stepWord}) afgerond.`
})
const title = computed(() => finished.value
  ? 'Alle opgaven zijn afgerond.'
  : (props.heading || 'Werk de opgave uit.'))
watch(title, text => emit('update:title', text), { immediate: true })

function submit() {
  if (solved.value) return
  feedback.value = checkAlgebraInput(answer.value, step.value.expected, problem.value.variables)
  if (feedback.value.kind === 'correct') {
    nextTick(() => nextButton.value?.focus({ preventScroll: true }))
  } else {
    nextTick(() => field.value?.focus({ preventScroll: true }))
  }
}

async function advance() {
  if (!solved.value) return
  if (lastStep.value) {
    stepIndex.value = 0
    problemIndex.value = lastProblem.value ? 0 : problemIndex.value + 1
  } else {
    stepIndex.value++
  }
  answer.value = ''
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="algebra-lab" role="group" aria-label="Werk de algebraïsche opgave uit">
    <slot v-if="showPrompt" name="prompt" />
    <div class="algebra-lab__head">
      <p class="algebra-lab__progress">
        <span data-progress="problem">Opgave {{ problemIndex + 1 }} van {{ problems.length }}</span>
        <span data-progress="step">Stap {{ stepIndex + 1 }} van {{ steps.length }}</span>
      </p>
      <div v-if="contextLines.length" class="algebra-lab__context">
        <p v-for="(line, index) in contextLines" :key="index" class="algebra-lab__context-line">
          <MathText :text="line" />
        </p>
      </div>
      <p v-if="expression" class="algebra-lab__expression"><MathText :text="expression" /></p>
    </div>

    <p class="algebra-lab__prompt"><MathText :text="step.prompt" /></p>

    <form class="algebra-lab__answer" @submit.prevent="submit">
      <label :for="inputId" class="algebra-lab__label">Jouw antwoord</label>
      <div class="algebra-lab__row">
        <input :id="inputId" ref="field" v-model="answer" class="algebra-lab__input" type="text"
          autocomplete="off" autocapitalize="off" spellcheck="false" :readonly="solved"
          :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
        <button v-if="!solved" type="submit" class="btn btn-ghost algebra-lab__check">
          Controleer <PhCheck aria-hidden="true" />
        </button>
        <button v-else ref="nextButton" type="button" class="btn btn-ghost algebra-lab__next" @click="advance">
          {{ nextLabel }}
          <PhArrowCounterClockwise v-if="lastStep && lastProblem" aria-hidden="true" />
          <PhArrowRight v-else aria-hidden="true" />
        </button>
      </div>
    </form>

    <div :id="feedbackId" class="algebra-lab__feedback" role="status">
      <template v-if="feedback">
        <p class="algebra-lab__result" :class="`algebra-lab__result--${feedback.kind}`">
          <PhCheck v-if="feedback.kind === 'correct'" class="algebra-lab__result-icon" aria-hidden="true" />
          <PhX v-else-if="feedback.kind === 'incorrect'" class="algebra-lab__result-icon" aria-hidden="true" />
          <span>{{ feedback.message }}</span>
        </p>
        <p v-if="showHint" class="algebra-lab__hint"><MathText :text="step.hint" /></p>
        <p v-if="showExplanation" class="algebra-lab__explanation"><MathText :text="step.explanation" /></p>
      </template>
    </div>

    <p v-if="finished" class="algebra-lab__summary" role="status">{{ summary }}</p>
  </div>
</template>

<style scoped>
.algebra-lab {
  display: grid;
  flex: 1 1 auto;
  align-content: center;
  justify-items: center;
  gap: clamp(4px, 1.4dvh, 16px);
  width: 100%;
  max-width: 60rem;
  min-width: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 24px);
  line-height: 1.25;
}
.algebra-lab p { margin: 0; }
.algebra-lab > .lab-prompt {
  max-width: 68ch;
  font-size: clamp(15px, 1.45vw, 21px);
  line-height: 1.22;
  text-align: center;
}
.algebra-lab__head {
  display: grid;
  justify-items: center;
  gap: clamp(2px, .8dvh, 10px);
  width: 100%;
  min-width: 0;
}
.algebra-lab__progress {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .2em 1.2em;
  font-weight: 650;
}
.algebra-lab__context {
  display: grid;
  justify-items: center;
  gap: 2px;
  max-width: 68ch;
  min-width: 0;
  text-align: center;
}
.algebra-lab__context-line {
  max-width: 100%;
  font-size: clamp(17px, 1.8vw, 27px);
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.algebra-lab__expression {
  max-width: 100%;
  font-size: clamp(30px, 4.1vw, 60px);
  font-weight: 650;
  line-height: 1.2;
  text-align: center;
  overflow-wrap: anywhere;
}
.algebra-lab__expression :deep(.katex) { font-size: 1em; }
.algebra-lab__prompt {
  max-width: 56ch;
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 600;
  text-align: center;
  overflow-wrap: anywhere;
}
.algebra-lab__answer {
  display: grid;
  gap: 4px;
  width: min(100%, 40rem);
  min-width: 0;
}
.algebra-lab__label { font-weight: 650; }
.algebra-lab__row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.algebra-lab__input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 52px;
  padding: .3em .6em;
  border: 2px solid var(--color-line);
  border-radius: 0;
  color: var(--color-ink);
  background: var(--color-panel);
  font: inherit;
  font-size: clamp(20px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.2;
}
.algebra-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.algebra-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.algebra-lab__input:read-only { background: var(--color-panel-muted); }
.algebra-lab__check,
.algebra-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.algebra-lab__feedback {
  display: grid;
  justify-items: center;
  gap: 2px;
  width: min(100%, 44rem);
  min-height: 1.5em;
  text-align: center;
}
.algebra-lab__result {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 700;
}
.algebra-lab__result--correct { color: var(--color-workbook); }
.algebra-lab__result--incorrect,
.algebra-lab__result--invalid,
.algebra-lab__result--empty { color: var(--color-presentation); }
.algebra-lab__result-icon {
  flex: 0 0 auto;
  width: 1.15em;
  height: 1.15em;
}
.algebra-lab__hint,
.algebra-lab__explanation {
  max-width: 58ch;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.algebra-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
  text-align: start;
}
.algebra-lab__summary {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-workbook);
  font-size: clamp(17px, 1.6vw, 24px);
  font-weight: 700;
  text-align: start;
}
.algebra-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }
@media (max-height: 560px) {
  .algebra-lab { gap: 2px; font-size: clamp(13px, 2.1vw, 16px); }
  .algebra-lab__context-line { font-size: clamp(14px, 2vw, 18px); }
  .algebra-lab__expression { font-size: clamp(22px, 3.2vw, 32px); }
  .algebra-lab__prompt { font-size: clamp(13px, 2.1vw, 17px); }
  .algebra-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .algebra-lab__label { font-size: clamp(12px, 1.8vw, 14px); }
  .algebra-lab__check,
  .algebra-lab__next { min-height: 44px; font-size: clamp(15px, 2.2vw, 18px); }
  .algebra-lab__summary { font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
