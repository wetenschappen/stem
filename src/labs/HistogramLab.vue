<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { formatDecimal } from './plot.js'
import { formatClass, classChoiceFeedback, checkCountInput } from './histogram.js'
import HistogramFigure from './HistogramFigure.vue'

// Twee fasen: eerst groepeert de leerling elke meting in de juiste klasse en
// groeit het histogram; daarna leest hij aantallen af uit het histogram.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  classes: { type: Array, default: () => labTypes.histogram.defaults.classes },
  values: { type: Array, default: () => labTypes.histogram.defaults.values },
  questions: { type: Array, default: () => labTypes.histogram.defaults.questions },
  xLabel: { type: String, default: labTypes.histogram.defaults.xLabel },
  yLabel: { type: String, default: labTypes.histogram.defaults.yLabel },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`
const assigned = ref([])
const lastChoice = ref(null)
const feedback = ref(null)
const questionIndex = ref(0)
const answer = ref('')
const field = ref(null)
const nextButton = ref(null)

const values = computed(() => props.values ?? [])
const questions = computed(() => props.questions ?? [])
const currentIndex = computed(() => assigned.value.length)
const currentValue = computed(() => values.value[currentIndex.value] ?? null)
const phase = computed(() => currentIndex.value < values.value.length
  ? 'assign'
  : questionIndex.value < questions.value.length ? 'question' : 'done')
const question = computed(() => questions.value[questionIndex.value] ?? null)
const lastQuestion = computed(() => questionIndex.value >= questions.value.length - 1)
const solved = computed(() => feedback.value?.kind === 'correct')
const frequencies = computed(() => {
  const counts = props.classes.map(() => 0)
  for (const item of assigned.value) counts[item.index]++
  return counts
})
const highlightIndex = computed(() => phase.value === 'assign' ? (assigned.value.at(-1)?.index ?? -1) : -1)
const placedText = computed(() => `${assigned.value.length} van ${values.value.length} metingen gegroepeerd`)

watch(() => props.heading, text => emit('update:title', text), { immediate: true })
watch(phase, async value => {
  // De feedback van de laatste plaatsing hoort niet meer bij de nieuwe fase.
  if (value !== 'assign') feedback.value = null
  if (value === 'question' || value === 'done') emit('focus-heading')
})

function place(choiceIndex) {
  if (phase.value !== 'assign') return
  const result = classChoiceFeedback(props.classes, currentValue.value, choiceIndex)
  feedback.value = result
  if (result.kind === 'correct') {
    lastChoice.value = null
    assigned.value = [...assigned.value, { value: currentValue.value, index: choiceIndex }]
  } else {
    lastChoice.value = choiceIndex
  }
}

function classState(index) {
  return lastChoice.value === index && feedback.value?.kind === 'incorrect' ? 'incorrect' : null
}

async function submitQuestion() {
  if (phase.value !== 'question' || solved.value) return
  const result = checkCountInput(answer.value, question.value.answer)
  feedback.value = result
  if (result.kind === 'correct') {
    await nextTick()
    nextButton.value?.focus({ preventScroll: true })
  } else {
    await nextTick()
    field.value?.focus({ preventScroll: true })
  }
}

async function advanceQuestion() {
  if (!solved.value) return
  if (lastQuestion.value) {
    questionIndex.value = questions.value.length
    answer.value = ''
    feedback.value = null
    await nextTick()
    emit('focus-heading')
    return
  }
  questionIndex.value++
  answer.value = ''
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}

async function restart() {
  assigned.value = []
  lastChoice.value = null
  feedback.value = null
  questionIndex.value = 0
  answer.value = ''
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="histogram-lab" :data-phase="phase" :data-placed="assigned.length"
    :data-current-value="currentValue ?? ''">
    <div v-if="showPrompt" class="histogram-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="histogram-lab__visual">
      <p class="histogram-lab__progress">{{ placedText }}</p>
      <HistogramFigure class="histogram-lab__figure" :classes="classes" :frequencies="frequencies"
        :x-label="xLabel" :y-label="yLabel" :highlight-index="highlightIndex" :show-values="false" />
    </div>

    <div class="histogram-lab__work">
      <template v-if="phase === 'assign'">
        <p class="histogram-lab__value">
          Meting {{ currentIndex + 1 }} van {{ values.length }}: in welke klasse hoort
          <strong>{{ formatDecimal(currentValue) }}</strong>?
        </p>
        <div class="histogram-lab__classes" role="group" aria-label="Kies de klasse">
          <button v-for="(item, index) in classes" :key="index" type="button"
            class="histogram-lab__class" :class="{ 'histogram-lab__class--incorrect': classState(index) === 'incorrect' }"
            :data-class-index="index" :data-choice="index" @click="place(index)">{{ formatClass(item) }}</button>
        </div>
      </template>

      <template v-else-if="phase === 'question'">
        <p class="histogram-lab__question">Vraag {{ questionIndex + 1 }} van {{ questions.length }}:
          <MathText :text="question.prompt" /></p>
        <form class="histogram-lab__answer" @submit.prevent="submitQuestion">
          <label :for="inputId" class="histogram-lab__label">Jouw antwoord</label>
          <div class="histogram-lab__row">
            <input :id="inputId" ref="field" v-model="answer" class="histogram-lab__input" type="text"
              inputmode="numeric" autocomplete="off" autocapitalize="off" spellcheck="false"
              :readonly="solved" :aria-invalid="Boolean(feedback) && feedback.kind !== 'correct' || undefined"
              :aria-describedby="feedbackId" />
            <button v-if="!solved" type="submit" class="btn btn-ghost histogram-lab__check">
              Controleer <PhCheck aria-hidden="true" />
            </button>
            <button v-else ref="nextButton" type="button" class="btn btn-ghost histogram-lab__next" @click="advanceQuestion">
              <template v-if="!lastQuestion">Volgende vraag <PhArrowRight aria-hidden="true" /></template>
              <template v-else>Afronden <PhArrowRight aria-hidden="true" /></template>
            </button>
          </div>
        </form>
      </template>

      <template v-else>
        <p class="histogram-lab__done">Je hebt alle {{ values.length }} metingen gegroepeerd en alle vragen beantwoord.</p>
        <button type="button" class="btn btn-ghost histogram-lab__restart" @click="restart">
          Opnieuw <PhArrowCounterClockwise aria-hidden="true" />
        </button>
      </template>

      <div :id="feedbackId" class="histogram-lab__feedback" role="status" aria-atomic="true"
        :data-verdict="feedback?.kind ?? 'idle'">
        <template v-if="feedback">
          <p class="histogram-lab__verdict"
            :class="feedback.kind === 'correct' ? 'histogram-lab__verdict--correct' : 'histogram-lab__verdict--incorrect'">
            <PhCheck v-if="feedback.kind === 'correct'" aria-hidden="true" />
            <PhX v-else aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p v-if="phase === 'question' && feedback.kind === 'correct' && question.explanation"
            class="histogram-lab__explanation"><MathText :text="question.explanation" /></p>
          <p v-if="phase === 'question' && feedback.kind === 'incorrect'" class="histogram-lab__hint">
            <MathText :text="question.hint || 'Tel de staven of lees de klassegrenzen af op de horizontale as.'" />
          </p>
        </template>
        <p v-else-if="phase === 'assign'" class="histogram-lab__instruction">
          Klik op de klasse waarin de meting hoort.
        </p>
        <p v-else-if="phase === 'question'" class="histogram-lab__instruction">
          Lees het antwoord af op het histogram en typ het getal.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.histogram-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.15fr) minmax(270px, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px) clamp(10px, 2.6vw, 36px);
  width: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.histogram-lab p { margin: 0; }
.histogram-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.histogram-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.histogram-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.histogram-lab__progress { font-weight: 650; text-align: center; }
.histogram-lab__figure { width: min(100%, 32rem); }
.histogram-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.histogram-lab__value,
.histogram-lab__question { font-weight: 650; overflow-wrap: anywhere; }
.histogram-lab__classes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 10px;
  min-width: 0;
}
.histogram-lab__class {
  min-width: 44px;
  min-height: 48px;
  padding: .2em .5em;
  color: var(--color-ink);
  background: transparent;
  border-bottom: 2px solid var(--abc-rule);
  border-radius: 0;
  font: inherit;
  font-size: clamp(17px, 1.7vw, 26px);
  font-weight: 650;
  line-height: 1.15;
  cursor: pointer;
}
.histogram-lab__class:hover { background: var(--color-digital-soft); }
.histogram-lab__class--incorrect { border-color: var(--color-presentation); background: var(--color-presentation-soft); }
.histogram-lab__class:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.histogram-lab__answer { display: grid; gap: 4px; min-width: 0; }
.histogram-lab__label { font-weight: 650; }
.histogram-lab__row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.histogram-lab__input {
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
.histogram-lab__input:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.histogram-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.histogram-lab__input:read-only { background: var(--color-panel-muted); }
.histogram-lab__check,
.histogram-lab__next,
.histogram-lab__restart { flex: 0 0 auto; min-height: 44px; white-space: nowrap; }
.histogram-lab__feedback { display: grid; gap: 2px; min-height: 1.4em; }
.histogram-lab__verdict { display: inline-flex; align-items: center; gap: .35em; font-weight: 700; overflow-wrap: anywhere; }
.histogram-lab__verdict svg { flex: 0 0 auto; width: 1.15em; height: 1.15em; }
.histogram-lab__verdict--correct { color: var(--color-workbook); }
.histogram-lab__verdict--incorrect { color: var(--color-presentation); }
.histogram-lab__instruction,
.histogram-lab__hint,
.histogram-lab__explanation { font-weight: 600; overflow-wrap: anywhere; }
.histogram-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.histogram-lab__done { font-weight: 700; }
.histogram-lab__restart { justify-self: start; }
.histogram-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

@media (max-height: 560px) {
  .histogram-lab { gap: 2px 12px; font-size: clamp(13px, 1.7vw, 16px); }
  .histogram-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .histogram-lab__figure { width: min(100%, 19rem); }
  .histogram-lab__class { min-height: 44px; font-size: clamp(13px, 1.7vw, 17px); }
  .histogram-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .histogram-lab__label,
  .histogram-lab__instruction,
  .histogram-lab__hint,
  .histogram-lab__explanation,
  .histogram-lab__verdict { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .histogram-lab__check,
  .histogram-lab__next,
  .histogram-lab__restart { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
