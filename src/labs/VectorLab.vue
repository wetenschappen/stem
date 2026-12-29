<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkChoice, checkComponents, checkVectorNumber } from './vector.js'
import VectorFigure from './VectorFigure.vue'

// Eén opgave tegelijk: de leerling leest de figuur of berekent de vector,
// typt de componenten of het getal (of kiest een antwoord) en controleert.
// Na een fout blijft de invoer staan; een juist antwoord toont de uitleg.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.vector.defaults.tasks },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const baseId = useId()
const xId = `${baseId}-x`
const yId = `${baseId}-y`
const numberId = `${baseId}-number`
const feedbackId = `${baseId}-feedback`

const index = ref(0)
const answerX = ref('')
const answerY = ref('')
const answerNumber = ref('')
const selected = ref(null)
const feedback = ref(null)
const firstField = ref(null)
const nextButton = ref(null)

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.vector.defaults.tasks)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const kind = computed(() => task.value.kind)
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')
const verdictMessage = computed(() => feedback.value?.kind === 'incorrect'
  ? 'Nog niet.'
  : feedback.value?.message ?? '')
const hintText = computed(() => task.value.hint
  || 'Kijk eerst naar de figuur en vul daarna de componenten of het getal in.')

const instructionText = computed(() => {
  if (kind.value === 'point') return 'Typ de x-coördinaat en de y-coördinaat.'
  if (kind.value === 'components') return 'Typ de x-component en de y-component.'
  if (kind.value === 'number') return 'Typ je antwoord en druk op Controleer.'
  return 'Kies een antwoord en druk op Controleer.'
})

watch(() => props.heading, text => { if (text) emit('update:title', text) }, { immediate: true })

function choose(choiceIndex) {
  if (solved.value) return
  selected.value = choiceIndex
  feedback.value = null
}

function focusFirstInput() {
  if ((kind.value === 'point' || kind.value === 'components' || kind.value === 'number') && firstField.value) {
    firstField.value.focus({ preventScroll: true })
  }
}

function submit() {
  if (solved.value) return
  const current = task.value
  if (current.kind === 'point' || current.kind === 'components') {
    feedback.value = checkComponents(answerX.value, answerY.value, current.expected,
      { direction: current.kind === 'components' && current.direction === true })
  } else if (current.kind === 'number') {
    feedback.value = checkVectorNumber(answerNumber.value, current.expected, current.tolerance)
  } else if (current.kind === 'choice') {
    feedback.value = checkChoice(selected.value, current.answerIndex)
  }
  if (feedback.value?.kind === 'correct') {
    nextTick(() => nextButton.value?.focus({ preventScroll: true }))
  } else {
    nextTick(focusFirstInput)
  }
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  answerX.value = ''
  answerY.value = ''
  answerNumber.value = ''
  selected.value = null
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="vector-lab" :data-task="index + 1" :data-task-count="tasks.length"
    :data-kind="kind" :data-phase="phase">
    <div v-if="showPrompt" class="vector-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="vector-lab__visual">
      <p class="vector-lab__progress">
        <span data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</span>
      </p>
      <div v-if="task.figure" class="vector-lab__figure">
        <VectorFigure :range="task.figure.range" :points="task.figure.points ?? []"
          :vectors="task.figure.vectors ?? []" :lines="task.figure.lines ?? []"
          :description="task.figure.description" />
      </div>
    </div>

    <div class="vector-lab__work">
      <p class="vector-lab__question"><MathText :text="task.prompt" /></p>

      <form class="vector-lab__answer" @submit.prevent="submit">
        <template v-if="kind === 'point' || kind === 'components'">
          <div class="vector-lab__pair">
            <span class="vector-lab__component">
              <label :for="xId" class="vector-lab__label">x =</label>
              <input :id="xId" ref="firstField" v-model="answerX" class="vector-lab__input vector-lab__x"
                type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
                :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            </span>
            <span class="vector-lab__component">
              <label :for="yId" class="vector-lab__label">y =</label>
              <input :id="yId" v-model="answerY" class="vector-lab__input vector-lab__y"
                type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
                :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            </span>
          </div>
        </template>

        <template v-else-if="kind === 'number'">
          <label :for="numberId" class="vector-lab__label">Jouw antwoord</label>
          <span class="vector-lab__number-row">
            <input :id="numberId" ref="firstField" v-model="answerNumber"
              class="vector-lab__input vector-lab__number" type="text" inputmode="decimal"
              autocomplete="off" autocapitalize="off" spellcheck="false" :readonly="solved"
              :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            <span v-if="task.unit" class="vector-lab__unit" aria-hidden="true">{{ task.unit }}</span>
          </span>
        </template>

        <template v-else-if="kind === 'choice'">
          <div class="vector-lab__choices" role="group" aria-label="Kies een antwoord">
            <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
              class="vector-lab__choice"
              :class="{
                'vector-lab__choice--selected': selected === choiceIndex && !feedback,
                'vector-lab__choice--incorrect': feedback && feedback.kind !== 'correct' && selected === choiceIndex,
                'vector-lab__choice--correct': feedback && feedback.kind === 'correct' && selected === choiceIndex,
              }"
              :data-choice="choiceIndex" :aria-pressed="selected === choiceIndex"
              :aria-disabled="solved ? 'true' : undefined" @click="choose(choiceIndex)">
              <span class="vector-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
              <MathText class="vector-lab__choice-text" :text="choice" />
            </button>
          </div>
        </template>

        <div class="vector-lab__actions">
          <button v-if="!solved" type="submit" class="btn btn-ghost vector-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost vector-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <div :id="feedbackId" class="vector-lab__feedback" role="status" aria-atomic="true"
        :data-verdict="phase">
        <template v-if="feedback">
          <p class="vector-lab__verdict"
            :class="feedback.kind === 'correct' ? 'vector-lab__verdict--correct' : 'vector-lab__verdict--incorrect'">
            <PhCheck v-if="feedback.kind === 'correct'" aria-hidden="true" />
            <PhX v-else aria-hidden="true" />
            <span>{{ verdictMessage }}</span>
          </p>
          <p v-if="feedback.kind === 'incorrect'" class="vector-lab__hint">
            <MathText :text="hintText" />
          </p>
          <p v-if="feedback.kind === 'correct'" class="vector-lab__explanation">
            <MathText :text="task.explanation" />
          </p>
        </template>
        <p v-else class="vector-lab__instruction">{{ instructionText }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vector-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.1fr) minmax(270px, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px) clamp(10px, 2.6vw, 36px);
  width: 100%;
  min-width: 0;
  min-height: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.vector-lab p { margin: 0; }
.vector-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.vector-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.vector-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.vector-lab__progress {
  font-weight: 650;
  text-align: center;
}
.vector-lab__figure {
  display: grid;
  place-items: center;
  width: min(100%, 30rem);
  height: clamp(180px, 42dvh, 380px);
  min-width: 0;
  min-height: 0;
}
.vector-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.vector-lab__question {
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 650;
  overflow-wrap: anywhere;
}
.vector-lab__answer {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.vector-lab__label {
  font-weight: 700;
  white-space: nowrap;
}
.vector-lab__pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  min-width: 0;
}
.vector-lab__component {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.vector-lab__number-row {
  display: flex;
  align-items: center;
  gap: .3em;
  min-width: 0;
}
.vector-lab__input {
  min-width: 0;
  width: 100%;
  min-height: 52px;
  padding: .3em .55em;
  border: 2px solid var(--color-line);
  border-radius: 0;
  color: var(--color-ink);
  background: var(--color-panel);
  font: inherit;
  font-size: clamp(20px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.2;
}
.vector-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.vector-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.vector-lab__input:read-only { background: var(--color-panel-muted); }
.vector-lab__unit {
  flex: 0 0 auto;
  font-size: clamp(22px, 2.2vw, 34px);
  font-weight: 700;
  line-height: 1;
}
.vector-lab__choices {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.vector-lab__choice {
  display: grid;
  grid-template-columns: 1.1em minmax(0, 1fr);
  align-items: center;
  gap: .35em;
  min-width: 44px;
  min-height: 44px;
  padding: .22em .5em;
  border-bottom: 2px solid var(--abc-rule);
  border-radius: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: clamp(16px, 1.55vw, 23px);
  font-weight: 600;
  line-height: 1.15;
  text-align: start;
  cursor: pointer;
}
.vector-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.vector-lab__choice[aria-disabled='true'] { cursor: default; }
.vector-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.vector-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.vector-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.vector-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.vector-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.vector-lab__choice-text { min-width: 0; }
.vector-lab__actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-height: 44px;
}
.vector-lab__actions .btn {
  min-height: 44px;
  padding-block: 4px 8px;
}
.vector-lab__check,
.vector-lab__next { flex: 0 0 auto; white-space: nowrap; }
.vector-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
}
.vector-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
}
.vector-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.vector-lab__verdict--correct { color: var(--color-workbook); }
.vector-lab__verdict--incorrect { color: var(--color-presentation); }
.vector-lab__instruction,
.vector-lab__hint,
.vector-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.vector-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.vector-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .vector-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .vector-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .vector-lab__figure { height: clamp(140px, 38dvh, 215px); }
  .vector-lab__question { font-size: clamp(14px, 1.7vw, 17px); }
  .vector-lab__label { font-size: clamp(12px, 1.6vw, 14px); }
  .vector-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .vector-lab__choice { min-height: 44px; padding: .1em .4em; font-size: clamp(13px, 1.6vw, 16px); }
  .vector-lab__instruction,
  .vector-lab__hint,
  .vector-lab__explanation { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .vector-lab__verdict { font-size: clamp(14px, 1.8vw, 17px); }
  .vector-lab__check,
  .vector-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
