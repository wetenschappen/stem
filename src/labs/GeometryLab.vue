<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkGeometryNumber, checkMulti, checkTextInput } from './geometry.js'
import GeometryFigure from './GeometryFigure.vue'

// Eén opgave tegelijk: de leerling bekijkt de figuur, kiest of typt een
// antwoord en drukt op Controleer. Na een fout blijft de invoer staan en
// verschijnt de hint; na een juist antwoord volgt de uitleg en kan de leerling
// doorgaan. De figuren komen uit GeometryFigure.vue.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.geometry.defaults.tasks },
  heading: { type: String, default: '' },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.geometry.defaults.tasks)
const index = ref(0)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const kind = computed(() => task.value.kind)
const answer = ref('')
const selected = ref(null)
const feedback = ref(null)
const field = ref(null)
const checkButton = ref(null)
const nextButton = ref(null)

const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')
const selectedIndexes = computed(() => Array.isArray(selected.value) ? selected.value : [])
const hintText = computed(() => task.value.hint
  || 'Kijk eerst naar de figuur en lees de opgave nog eens aandachtig.')
const instructionText = computed(() => {
  if (kind.value === 'choice') return selected.value === null ? 'Kies een antwoord.' : 'Druk op Controleer.'
  if (kind.value === 'multi') return selectedIndexes.value.length === 0 ? 'Kies minstens één antwoord.' : 'Druk op Controleer.'
  return 'Typ je antwoord en druk op Controleer.'
})
const verdictText = computed(() => {
  if (!feedback.value) return ''
  if (feedback.value.kind === 'correct') return 'Juist!'
  if (feedback.value.kind === 'incorrect') return 'Nog niet.'
  return feedback.value.message
})
const choiceSelected = indexValue => kind.value === 'multi'
  ? selectedIndexes.value.includes(indexValue)
  : selected.value === indexValue

watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

function choose(choiceIndex) {
  if (solved.value) return
  if (kind.value === 'multi') {
    const current = selectedIndexes.value
    selected.value = current.includes(choiceIndex)
      ? current.filter(item => item !== choiceIndex)
      : [...current, choiceIndex].sort((a, b) => a - b)
  } else {
    selected.value = choiceIndex
  }
  feedback.value = null
}

async function submit() {
  if (solved.value) return
  const current = task.value
  if (current.kind === 'choice') {
    if (selected.value === null) {
      feedback.value = { kind: 'empty', message: 'Kies een antwoord.' }
    } else {
      const correct = selected.value === current.answerIndex
      feedback.value = { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Niet juist.' }
    }
  } else if (current.kind === 'multi') {
    feedback.value = checkMulti(selectedIndexes.value, current.answerIndexes, current.choices)
  } else if (current.kind === 'number') {
    feedback.value = checkGeometryNumber(answer.value, current.expected)
  } else {
    feedback.value = checkTextInput(answer.value, current.expected, current.alsoAccepted ?? [])
  }
  await nextTick()
  if (feedback.value.kind === 'correct') {
    nextButton.value?.focus({ preventScroll: true })
  } else if (field.value) {
    field.value.focus({ preventScroll: true })
  } else {
    checkButton.value?.focus({ preventScroll: true })
  }
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  answer.value = ''
  selected.value = task.value.kind === 'multi' ? [] : null
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="geometry-lab" :class="{ 'geometry-lab--with-prompt': showPrompt }"
    :data-task="index + 1" :data-task-count="tasks.length"
    :data-kind="kind" :data-phase="phase">
    <div v-if="showPrompt" class="geometry-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="geometry-lab__visual">
      <p class="geometry-lab__progress">
        <span data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</span>
      </p>
      <div v-if="task.figure" class="geometry-lab__figure">
        <GeometryFigure :figure="task.figure" />
      </div>
    </div>

    <div class="geometry-lab__work">
      <p class="geometry-lab__question"><MathText :text="task.prompt" /></p>

      <form class="geometry-lab__answer" @submit.prevent="submit">
        <template v-if="kind === 'choice' || kind === 'multi'">
          <div class="geometry-lab__choices" role="group"
            :aria-label="kind === 'multi' ? 'Kies alle juiste antwoorden' : 'Kies een antwoord'">
            <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
              class="geometry-lab__choice"
              :class="{
                'geometry-lab__choice--selected': choiceSelected(choiceIndex) && !feedback,
                'geometry-lab__choice--incorrect': hasError && choiceSelected(choiceIndex),
                'geometry-lab__choice--correct': solved && choiceSelected(choiceIndex),
              }"
              :data-choice="choiceIndex" :aria-pressed="choiceSelected(choiceIndex)"
              :aria-disabled="solved ? 'true' : undefined" @click="choose(choiceIndex)">
              <span class="geometry-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
              <MathText class="geometry-lab__choice-text" :text="choice" />
              <span class="geometry-lab__choice-mark" aria-hidden="true">
                <template v-if="solved && choiceSelected(choiceIndex)">✓</template>
                <template v-else-if="choiceSelected(choiceIndex)">●</template>
              </span>
            </button>
          </div>
        </template>

        <template v-else-if="kind === 'number'">
          <label :for="inputId" class="geometry-lab__label">Jouw antwoord</label>
          <span class="geometry-lab__field">
            <input :id="inputId" ref="field" v-model="answer" class="geometry-lab__input" type="text"
              inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
              :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            <span v-if="task.unit" class="geometry-lab__unit" aria-hidden="true">{{ task.unit }}</span>
          </span>
        </template>

        <template v-else>
          <label :for="inputId" class="geometry-lab__label">Jouw antwoord</label>
          <input :id="inputId" ref="field" v-model="answer" class="geometry-lab__input" type="text"
            autocomplete="off" autocapitalize="off" spellcheck="false"
            :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
        </template>

        <div class="geometry-lab__actions">
          <button v-if="!solved" ref="checkButton" type="submit" class="btn btn-ghost geometry-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost geometry-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <div :id="feedbackId" class="geometry-lab__feedback" role="status" aria-atomic="true" :data-verdict="phase">
        <template v-if="feedback">
          <p class="geometry-lab__verdict"
            :class="feedback.kind === 'correct' ? 'geometry-lab__verdict--correct' : 'geometry-lab__verdict--incorrect'">
            <PhCheck v-if="feedback.kind === 'correct'" aria-hidden="true" />
            <PhX v-else aria-hidden="true" />
            <span>{{ verdictText }}</span>
          </p>
          <p v-if="feedback.kind === 'incorrect' || feedback.kind === 'incomplete'" class="geometry-lab__hint">
            <MathText :text="hintText" />
          </p>
          <p v-if="feedback.kind === 'correct'" class="geometry-lab__explanation">
            <MathText :text="task.explanation" />
          </p>
        </template>
        <p v-else class="geometry-lab__instruction">{{ instructionText }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.geometry-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.1fr) minmax(260px, 1fr);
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
.geometry-lab:not(.geometry-lab--with-prompt) { grid-template-rows: minmax(0, 1fr); }
.geometry-lab p { margin: 0; }
.geometry-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.geometry-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.geometry-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.geometry-lab__progress { font-weight: 650; text-align: center; }
.geometry-lab__figure {
  display: grid;
  place-items: center;
  width: min(100%, 32rem);
  height: clamp(170px, 42dvh, 380px);
  min-width: 0;
  min-height: 0;
}
.geometry-lab__figure :deep(.geometry-figure) {
  display: grid;
  place-items: center;
  max-height: 100%;
  min-height: 0;
  height: 100%;
}
.geometry-lab__figure :deep(.geometry-figure .geometry-figure__svg) {
  width: 100%;
  height: 100%;
  max-height: 100%;
  min-width: 0;
  min-height: 0;
}
.geometry-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.geometry-lab__question {
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 650;
  overflow-wrap: anywhere;
}
.geometry-lab__answer {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.geometry-lab__label { font-weight: 700; }
.geometry-lab__field {
  display: flex;
  align-items: center;
  gap: .3em;
  min-width: 0;
}
.geometry-lab__input {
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
.geometry-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.geometry-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.geometry-lab__input:read-only { background: var(--color-panel-muted); }
.geometry-lab__unit {
  flex: 0 0 auto;
  font-size: clamp(22px, 2.2vw, 34px);
  font-weight: 700;
  line-height: 1;
}
.geometry-lab__choices {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.geometry-lab__choice {
  display: grid;
  grid-template-columns: 1.1em minmax(0, 1fr) 1em;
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
.geometry-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.geometry-lab__choice[aria-disabled='true'] { cursor: default; }
.geometry-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.geometry-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.geometry-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.geometry-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.geometry-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.geometry-lab__choice-text { min-width: 0; }
.geometry-lab__choice-mark {
  justify-self: center;
  font-weight: 800;
  line-height: 1;
}
.geometry-lab__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}
.geometry-lab__actions .btn {
  min-height: 44px;
  padding-block: 4px 8px;
}
.geometry-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
}
.geometry-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
}
.geometry-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.geometry-lab__verdict--correct { color: var(--color-workbook); }
.geometry-lab__verdict--incorrect { color: var(--color-presentation); }
.geometry-lab__instruction,
.geometry-lab__hint,
.geometry-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.geometry-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.geometry-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort desktopvenster (901×560): figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .geometry-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .geometry-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .geometry-lab__figure { height: clamp(140px, 32dvh, 190px); }
  .geometry-lab__question { font-size: clamp(14px, 1.9vw, 18px); }
  .geometry-lab__choice { min-height: 44px; padding: .1em .4em; font-size: clamp(13px, 1.7vw, 16px); }
  .geometry-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .geometry-lab__label,
  .geometry-lab__instruction,
  .geometry-lab__hint,
  .geometry-lab__explanation { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .geometry-lab__verdict { font-size: clamp(14px, 1.8vw, 17px); }
  .geometry-lab__actions .btn { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
