<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import { arithmeticLatex, checkArithmeticInput } from './arithmetic.js'

// Eén opgave per keer: de uitdrukking blijft staan en elke stap wordt exact
// gecontroleerd tegen step.expected. Na een fout blijft de getypte tekst staan.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  problems: { type: Array, default: () => labTypes.arithmetic.defaults.problems },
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

const problems = computed(() => props.problems?.length ? props.problems : labTypes.arithmetic.defaults.problems)
const problem = computed(() => problems.value[Math.min(problemIndex.value, problems.value.length - 1)])
const steps = computed(() => problem.value.steps)
const step = computed(() => steps.value[Math.min(stepIndex.value, steps.value.length - 1)])
const lastStep = computed(() => stepIndex.value >= steps.value.length - 1)
const lastProblem = computed(() => problemIndex.value >= problems.value.length - 1)
const solved = computed(() => feedback.value?.kind === 'correct')
const finished = computed(() => solved.value && lastStep.value && lastProblem.value)
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const showHint = computed(() => feedback.value?.kind === 'incorrect' && Boolean(step.value.hint))
const showExplanation = computed(() => solved.value && Boolean(step.value.explanation))
const nextLabel = computed(() => !lastStep.value ? 'Volgende stap' : !lastProblem.value ? 'Volgende opgave' : 'Opnieuw')
const formula = computed(() => {
  const latex = arithmeticLatex(problem.value.expression)
  return latex === null ? problem.value.expression : inlineMath(latex)
})
const summary = computed(() => {
  const totalSteps = problems.value.reduce((count, item) => count + item.steps.length, 0)
  const problemWord = problems.value.length === 1 ? 'opgave' : 'opgaven'
  const stepWord = totalSteps === 1 ? 'stap' : 'stappen'
  return `Je hebt alle ${problems.value.length} ${problemWord} (${totalSteps} ${stepWord}) afgerond.`
})
const title = computed(() => finished.value ? 'Alle opgaven zijn afgerond.' : 'Bereken de uitdrukking.')
watch(title, text => emit('update:title', text), { immediate: true })

function submit() {
  if (solved.value) return
  feedback.value = checkArithmeticInput(answer.value, step.value.expected)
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
  <div class="arithmetic-lab" role="group" aria-label="Reken de uitdrukking uit">
    <slot v-if="showPrompt" name="prompt" />
    <div class="arithmetic-lab__head">
      <p class="arithmetic-lab__progress">
        <span data-progress="problem">Opgave {{ problemIndex + 1 }} van {{ problems.length }}</span>
        <span data-progress="step">Stap {{ stepIndex + 1 }} van {{ steps.length }}</span>
      </p>
      <p class="arithmetic-lab__expression"><MathText :text="formula" /></p>
    </div>

    <p class="arithmetic-lab__prompt"><MathText :text="step.prompt" /></p>

    <form class="arithmetic-lab__answer" @submit.prevent="submit">
      <label :for="inputId" class="arithmetic-lab__label">Jouw antwoord</label>
      <div class="arithmetic-lab__row">
        <input :id="inputId" ref="field" v-model="answer" class="arithmetic-lab__input" type="text"
          autocomplete="off" autocapitalize="off" spellcheck="false" :readonly="solved"
          :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
        <button v-if="!solved" type="submit" class="btn btn-ghost arithmetic-lab__check">
          Controleer <PhCheck aria-hidden="true" />
        </button>
        <button v-else ref="nextButton" type="button" class="btn btn-ghost arithmetic-lab__next" @click="advance">
          {{ nextLabel }}
          <PhArrowCounterClockwise v-if="lastStep && lastProblem" aria-hidden="true" />
          <PhArrowRight v-else aria-hidden="true" />
        </button>
      </div>
    </form>

    <div :id="feedbackId" class="arithmetic-lab__feedback" role="status">
      <template v-if="feedback">
        <p class="arithmetic-lab__result" :class="`arithmetic-lab__result--${feedback.kind}`">
          <PhCheck v-if="feedback.kind === 'correct'" class="arithmetic-lab__result-icon" aria-hidden="true" />
          <PhX v-else-if="feedback.kind === 'incorrect'" class="arithmetic-lab__result-icon" aria-hidden="true" />
          <span>{{ feedback.message }}</span>
        </p>
        <p v-if="showHint" class="arithmetic-lab__hint"><MathText :text="step.hint" /></p>
        <p v-if="showExplanation" class="arithmetic-lab__explanation"><MathText :text="step.explanation" /></p>
      </template>
    </div>

    <p v-if="finished" class="arithmetic-lab__summary" role="status">{{ summary }}</p>
  </div>
</template>

<style scoped>
.arithmetic-lab {
  display: grid;
  flex: 1 1 auto;
  align-content: center;
  justify-items: center;
  gap: clamp(4px, 1.4dvh, 16px);
  width: 100%;
  max-width: 56rem;
  min-width: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 24px);
  line-height: 1.25;
}
.arithmetic-lab p { margin: 0; }
.arithmetic-lab > .lab-prompt {
  max-width: 68ch;
  font-size: clamp(15px, 1.45vw, 21px);
  line-height: 1.22;
  text-align: center;
}
.arithmetic-lab__head {
  display: grid;
  justify-items: center;
  gap: clamp(2px, .8dvh, 10px);
  width: 100%;
  min-width: 0;
}
.arithmetic-lab__progress {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .2em 1.2em;
  font-weight: 650;
}
.arithmetic-lab__expression {
  max-width: 100%;
  font-size: clamp(32px, 4.4vw, 64px);
  font-weight: 650;
  line-height: 1.2;
  text-align: center;
}
.arithmetic-lab__expression :deep(.katex) { font-size: 1em; }
.arithmetic-lab__prompt {
  max-width: 56ch;
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 600;
  text-align: center;
  overflow-wrap: anywhere;
}
.arithmetic-lab__answer {
  display: grid;
  gap: 4px;
  width: min(100%, 40rem);
  min-width: 0;
}
.arithmetic-lab__label { font-weight: 650; }
.arithmetic-lab__row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.arithmetic-lab__input {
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
.arithmetic-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.arithmetic-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.arithmetic-lab__input:read-only { background: var(--color-panel-muted); }
.arithmetic-lab__check,
.arithmetic-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.arithmetic-lab__feedback {
  display: grid;
  justify-items: center;
  gap: 2px;
  width: min(100%, 40rem);
  min-height: 1.5em;
  text-align: center;
}
.arithmetic-lab__result {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 700;
}
.arithmetic-lab__result--correct { color: var(--color-workbook); }
.arithmetic-lab__result--incorrect { color: var(--color-presentation); }
.arithmetic-lab__result-icon {
  flex: 0 0 auto;
  width: 1.15em;
  height: 1.15em;
}
.arithmetic-lab__hint,
.arithmetic-lab__explanation {
  max-width: 56ch;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.arithmetic-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
  text-align: start;
}
.arithmetic-lab__summary {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-workbook);
  font-size: clamp(17px, 1.6vw, 24px);
  font-weight: 700;
  text-align: start;
}
.arithmetic-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }
@media (max-height: 560px) {
  .arithmetic-lab { gap: 2px; font-size: clamp(13px, 2.1vw, 16px); }
  .arithmetic-lab__expression { font-size: clamp(22px, 3.2vw, 32px); }
  .arithmetic-lab__prompt { font-size: clamp(13px, 2.1vw, 17px); }
  .arithmetic-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .arithmetic-lab__label { font-size: clamp(12px, 1.8vw, 14px); }
  .arithmetic-lab__check,
  .arithmetic-lab__next { min-height: 44px; font-size: clamp(15px, 2.2vw, 18px); }
  .arithmetic-lab__summary { font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
