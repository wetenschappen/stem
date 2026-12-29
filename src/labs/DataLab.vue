<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkChoice, checkNumberInput } from './data.js'
import DataFigure from './DataFigure.vue'

// Eén opgave tegelijk: de leerling leest de figuur, rekent op papier, typt een
// getal of kiest een antwoord en controleert. Na een fout blijft het antwoord
// staan en verschijnt de hint; na een juist antwoord volgt de uitleg.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.data.defaults.tasks },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`

const index = ref(0)
const answer = ref('')
const selected = ref(null)
const feedback = ref(null)
const field = ref(null)
const nextButton = ref(null)

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.data.defaults.tasks)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const isChoice = computed(() => task.value.kind === 'choice')
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const showHint = computed(() => feedback.value?.kind === 'incorrect')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')
const verdict = computed(() => feedback.value?.kind === 'incorrect' ? 'Nog niet.' : feedback.value?.message ?? '')
const hintText = computed(() => task.value.hint
  || 'Lees de figuur aandachtig af en reken stap voor stap.')
const nextLabel = computed(() => last.value ? 'Opnieuw' : 'Volgende')

watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

async function submit() {
  if (solved.value) return
  if (isChoice.value) {
    if (selected.value === null) return
    feedback.value = checkChoice(selected.value, task.value.answerIndex)
  } else {
    feedback.value = checkNumberInput(answer.value, task.value.expected, task.value.tolerance)
  }
  if (feedback.value.kind === 'correct') {
    await nextTick()
    nextButton.value?.focus({ preventScroll: true })
  } else if (!isChoice.value) {
    await nextTick()
    field.value?.focus({ preventScroll: true })
  }
}

function choose(choiceIndex) {
  if (solved.value) return
  selected.value = choiceIndex
  if (feedback.value && feedback.value.kind !== 'correct') feedback.value = null
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  answer.value = ''
  selected.value = null
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="data-lab" :data-task="index + 1" :data-task-count="tasks.length"
    :data-kind="task.kind" :data-phase="phase">
    <div v-if="showPrompt" class="data-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="data-lab__visual">
      <p class="data-lab__progress" data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <div class="data-lab__figure-zone">
        <DataFigure :key="index" class="data-lab__figure" :figure="task.figure" />
      </div>
    </div>

    <div class="data-lab__work">
      <p class="data-lab__question"><MathText :text="task.prompt" /></p>

      <form v-if="!isChoice" class="data-lab__answer" @submit.prevent="submit">
        <label :for="inputId" class="data-lab__label">Jouw antwoord</label>
        <div class="data-lab__row">
          <span class="data-lab__field">
            <input :id="inputId" ref="field" v-model="answer" class="data-lab__input" type="text"
              inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
              :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            <span v-if="task.unit" class="data-lab__unit" aria-hidden="true">{{ task.unit }}</span>
          </span>
          <button v-if="!solved" type="submit" class="btn btn-ghost data-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost data-lab__next" @click="advance">
            {{ nextLabel }}
            <PhArrowCounterClockwise v-if="last" aria-hidden="true" />
            <PhArrowRight v-else aria-hidden="true" />
          </button>
        </div>
      </form>

      <div v-else class="data-lab__choice-area">
        <div class="data-lab__choices" role="group" aria-label="Kies een antwoord">
          <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
            class="data-lab__choice"
            :class="{
              'data-lab__choice--selected': selected === choiceIndex,
              'data-lab__choice--incorrect': hasError && selected === choiceIndex,
              'data-lab__choice--correct': solved && selected === choiceIndex,
            }"
            :data-choice="choiceIndex"
            :aria-pressed="selected === choiceIndex"
            :aria-disabled="solved ? 'true' : undefined"
            @click="choose(choiceIndex)">
            <span class="data-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
            <span class="data-lab__choice-text"><MathText :text="choice" /></span>
            <span v-if="hasError && selected === choiceIndex" class="data-lab__choice-mark" aria-hidden="true">×</span>
            <span v-else-if="solved && selected === choiceIndex" class="data-lab__choice-mark" aria-hidden="true">✓</span>
            <span v-else-if="selected === choiceIndex" class="data-lab__choice-mark" aria-hidden="true">●</span>
          </button>
        </div>
        <div class="data-lab__actions">
          <button v-if="!solved" type="button" class="btn btn-ghost data-lab__check"
            :disabled="selected === null" @click="submit">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost data-lab__next" @click="advance">
            {{ nextLabel }}
            <PhArrowCounterClockwise v-if="last" aria-hidden="true" />
            <PhArrowRight v-else aria-hidden="true" />
          </button>
        </div>
      </div>

      <div :id="feedbackId" class="data-lab__feedback" role="status" aria-atomic="true"
        :data-verdict="phase">
        <template v-if="feedback">
          <p class="data-lab__verdict"
            :class="solved ? 'data-lab__verdict--correct' : 'data-lab__verdict--incorrect'">
            <PhCheck v-if="solved" aria-hidden="true" />
            <PhX v-else aria-hidden="true" />
            <span>{{ verdict }}</span>
          </p>
          <p v-if="showHint" class="data-lab__hint"><MathText :text="hintText" /></p>
          <p v-if="solved" class="data-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <p v-else class="data-lab__instruction">
          <template v-if="isChoice">Kies een antwoord en druk op Controleer.</template>
          <template v-else>Reken eerst op papier en typ dan je antwoord.</template>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.data-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.15fr) minmax(270px, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px) clamp(10px, 2.4vw, 34px);
  width: 100%;
  min-width: 0;
  min-height: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.data-lab p { margin: 0; }
.data-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.data-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.data-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.data-lab__progress { font-weight: 650; text-align: center; }
.data-lab__figure-zone {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: clamp(9.5rem, 36dvh, 21rem);
  min-width: 0;
  min-height: 0;
  overflow: auto;
}
.data-lab__figure { width: min(100%, 34rem); }
.data-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.data-lab__question {
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 700;
  overflow-wrap: anywhere;
}
.data-lab__answer { display: grid; gap: 4px; min-width: 0; }
.data-lab__label { font-weight: 650; }
.data-lab__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.data-lab__field {
  display: flex;
  flex: 1 1 7rem;
  align-items: center;
  gap: .25em;
  min-width: 0;
}
.data-lab__input {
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
.data-lab__input:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.data-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.data-lab__input:read-only { background: var(--color-panel-muted); }
.data-lab__unit {
  flex: 0 0 auto;
  font-size: clamp(18px, 1.9vw, 28px);
  font-weight: 700;
  line-height: 1;
}
.data-lab__choices {
  display: grid;
  gap: 4px;
  width: 100%;
  min-width: 0;
}
.data-lab__choice {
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
  font-size: clamp(15px, 1.5vw, 22px);
  font-weight: 600;
  line-height: 1.15;
  text-align: start;
  cursor: pointer;
}
.data-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.data-lab__choice[aria-disabled='true'] { cursor: default; }
.data-lab__choice--selected { border-color: var(--color-digital); background: var(--color-digital-soft); }
.data-lab__choice--incorrect { border-color: var(--color-presentation); background: var(--color-presentation-soft); }
.data-lab__choice--correct { border-color: var(--color-workbook); background: var(--color-workbook-soft); }
.data-lab__choice:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.data-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.data-lab__choice-text { min-width: 0; }
.data-lab__choice-mark { justify-self: center; font-weight: 800; line-height: 1; }
.data-lab__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}
.data-lab__check,
.data-lab__next { flex: 0 0 auto; min-height: 44px; white-space: nowrap; }
.data-lab__feedback { display: grid; gap: 2px; min-height: 1.4em; }
.data-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
  overflow-wrap: anywhere;
}
.data-lab__verdict svg { flex: 0 0 auto; width: 1.1em; height: 1.1em; }
.data-lab__verdict--correct { color: var(--color-workbook); }
.data-lab__verdict--incorrect { color: var(--color-presentation); }
.data-lab__instruction,
.data-lab__hint,
.data-lab__explanation { font-weight: 600; overflow-wrap: anywhere; }
.data-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.data-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .data-lab { gap: 2px 12px; font-size: clamp(13px, 1.7vw, 16px); }
  .data-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .data-lab__figure-zone { height: clamp(7.5rem, 30dvh, 12rem); }
  .data-lab__figure { width: min(100%, 24rem); }
  .data-lab__question { font-size: clamp(14px, 1.8vw, 18px); }
  .data-lab__choices { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 8px; }
  .data-lab__choice { font-size: clamp(12px, 1.45vw, 14px); }
  .data-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .data-lab__label,
  .data-lab__instruction,
  .data-lab__hint,
  .data-lab__explanation,
  .data-lab__verdict { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .data-lab__check,
  .data-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
