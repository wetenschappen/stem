<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkChoice, checkNumberInput, checkTextInput } from './graph.js'
import GraphFigure from './GraphFigure.vue'

// Eén graafopgave tegelijk: de figuur blijft in een vaste zone staan, de
// leerling kiest of typt een antwoord en controleert het.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.graph.defaults.tasks },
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

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.graph.defaults.tasks)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const typed = computed(() => task.value.kind === 'number' || task.value.kind === 'text')
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')

const hintText = computed(() => task.value.hint || defaultHint(task.value.kind))
watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

function defaultHint(kind) {
  if (kind === 'choice') return 'Lees de graaf aandachtig en kies één antwoord.'
  if (kind === 'text') return "Noteer de knopen in volgorde, gescheiden door komma's of pijlen."
  return 'Reken stap per stap en controleer je getal.'
}

function selectChoice(choiceIndex) {
  if (solved.value) return
  selected.value = choiceIndex
  feedback.value = null
}

async function check() {
  if (solved.value) return
  if (task.value.kind === 'choice') {
    feedback.value = checkChoice(selected.value, task.value.answerIndex)
  } else if (task.value.kind === 'number') {
    feedback.value = checkNumberInput(answer.value, task.value.expected)
  } else {
    feedback.value = checkTextInput(answer.value, task.value.expected, task.value.alsoAccepted ?? [])
  }
  if (feedback.value.kind === 'correct') {
    await nextTick()
    nextButton.value?.focus({ preventScroll: true })
  } else if (typed.value) {
    await nextTick()
    field.value?.focus({ preventScroll: true })
  }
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
  <div class="graph-lab" :data-task="index + 1" :data-task-count="tasks.length"
    :data-kind="task.kind" :data-phase="phase">
    <div v-if="showPrompt" class="graph-lab__prompt-slot">
      <slot name="prompt" />
    </div>

    <div class="graph-lab__visual">
      <p class="graph-lab__progress" data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <GraphFigure class="graph-lab__figure" :graph="task.graph" />
    </div>

    <div class="graph-lab__work">
      <p class="graph-lab__prompt"><MathText :text="task.prompt" /></p>

      <form v-if="typed" class="graph-lab__answer" @submit.prevent="check">
        <label :for="inputId" class="graph-lab__label">Jouw antwoord</label>
        <div class="graph-lab__row">
          <input :id="inputId" ref="field" v-model="answer" class="graph-lab__input" type="text"
            :inputmode="task.kind === 'number' ? 'decimal' : 'text'"
            autocomplete="off" autocapitalize="off" spellcheck="false" :readonly="solved"
            :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
          <button v-if="!solved" type="submit" class="btn btn-ghost graph-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost graph-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <template v-else>
        <div class="graph-lab__choices" role="group" aria-label="Kies een antwoord">
          <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
            class="graph-lab__choice"
            :class="{
              'graph-lab__choice--selected': selected === choiceIndex && !feedback,
              'graph-lab__choice--incorrect': feedback?.kind === 'incorrect' && selected === choiceIndex,
              'graph-lab__choice--correct': solved && selected === choiceIndex,
            }"
            :data-choice="choiceIndex"
            :aria-pressed="selected === choiceIndex"
            :aria-disabled="solved ? 'true' : undefined"
            @click="selectChoice(choiceIndex)">
            <span class="graph-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
            <MathText class="graph-lab__choice-text" :text="choice" />
            <span v-if="feedback?.kind === 'incorrect' && selected === choiceIndex"
              class="graph-lab__choice-mark" aria-hidden="true">×</span>
            <span v-else-if="solved && selected === choiceIndex"
              class="graph-lab__choice-mark" aria-hidden="true">✓</span>
            <span v-else-if="selected === choiceIndex"
              class="graph-lab__choice-mark" aria-hidden="true">●</span>
          </button>
        </div>
        <div class="graph-lab__actions">
          <button v-if="!solved" type="button" class="btn btn-ghost graph-lab__check"
            :disabled="selected === null" @click="check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost graph-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </template>

      <div :id="feedbackId" class="graph-lab__feedback" role="status" aria-atomic="true" :data-verdict="phase">
        <template v-if="solved">
          <p class="graph-lab__verdict graph-lab__verdict--correct">
            <PhCheck aria-hidden="true" />
            <span>Juist!</span>
          </p>
          <p class="graph-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <template v-else-if="feedback?.kind === 'incorrect'">
          <p class="graph-lab__verdict graph-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>Nog niet.</span>
          </p>
          <p class="graph-lab__hint"><MathText :text="hintText" /></p>
        </template>
        <template v-else-if="feedback">
          <p class="graph-lab__verdict graph-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
        </template>
        <p v-else class="graph-lab__instruction">
          {{ task.kind === 'choice' ? 'Kies een antwoord en druk op Controleer.' : 'Reken eerst op papier en typ dan je antwoord.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.graph-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 1fr);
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
.graph-lab p { margin: 0; }
.graph-lab__prompt-slot { grid-column: 1 / -1; min-width: 0; }
.graph-lab__prompt-slot :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.graph-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.graph-lab__progress {
  font-weight: 650;
  text-align: center;
}
.graph-lab__figure { width: min(100%, 30rem); }
.graph-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.graph-lab__prompt {
  font-weight: 700;
  overflow-wrap: anywhere;
}
.graph-lab__answer {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.graph-lab__label { font-weight: 650; }
.graph-lab__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.graph-lab__input {
  flex: 1 1 8rem;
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
.graph-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.graph-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.graph-lab__input:read-only { background: var(--color-panel-muted); }
.graph-lab__choices {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.graph-lab__choice {
  display: grid;
  grid-template-columns: 1.1em minmax(0, 1fr) 1em;
  align-items: center;
  gap: .35em;
  min-width: 44px;
  min-height: 44px;
  padding: .22em .4em;
  border: 0;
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
.graph-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.graph-lab__choice[aria-disabled='true'] { cursor: default; }
.graph-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.graph-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.graph-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.graph-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.graph-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.graph-lab__choice-text { min-width: 0; }
.graph-lab__choice-mark {
  justify-self: center;
  font-weight: 800;
  line-height: 1;
}
.graph-lab__actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-height: 44px;
}
.graph-lab__check,
.graph-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.graph-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
  width: 100%;
  min-width: 0;
}
.graph-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
}
.graph-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.graph-lab__verdict--correct { color: var(--color-workbook); }
.graph-lab__verdict--incorrect { color: var(--color-presentation); }
.graph-lab__instruction,
.graph-lab__hint,
.graph-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.graph-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.graph-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .graph-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .graph-lab__prompt-slot :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .graph-lab__figure { width: min(100%, 21rem); }
  .graph-lab__prompt { font-size: clamp(14px, 1.8vw, 18px); }
  .graph-lab__choice { min-height: 44px; padding: .08em .3em; font-size: clamp(13px, 1.6vw, 16px); }
  .graph-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .graph-lab__label,
  .graph-lab__instruction,
  .graph-lab__hint,
  .graph-lab__explanation,
  .graph-lab__verdict { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .graph-lab__check,
  .graph-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
