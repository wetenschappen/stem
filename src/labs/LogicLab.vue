<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import {
  checkCounterexample, checkOrder, checkStatement, checkTruthTable, shuffledSteps,
} from './logic.js'

// Eén opgave per keer. Vier antwoordzones: een uitspraak beoordelen, een
// tegenvoorbeeld typen, een waarheidstabel invullen of de stappen ordenen.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.logic.defaults.tasks },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.logic.defaults.tasks)
const index = ref(0)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)

const rootElement = ref(null)
const nextButton = ref(null)
const selectedChoice = ref(null)
const answer = ref('')
const tableValues = ref([])
const orderSteps = ref([])
const feedback = ref(null)

const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')

const fallbackHints = {
  statement: 'Lees de uitspraak opnieuw en zoek een geval dat aan de voorwaarde voldoet maar niet aan het gevolg.',
  counterexample: 'Zoek één getal waarvoor de voorwaarde waar is en het gevolg onwaar.',
  table: 'Bepaal eerst de waarheidswaarde van elk deel en vul daarna de kolom in.',
  order: 'Lees de stappen opnieuw en kijk welke stap eerst moet gebeuren.',
}
const hintText = computed(() => task.value.hint || fallbackHints[task.value.kind])
const instruction = computed(() => ({
  statement: 'Kies de juiste beoordeling en druk op Controleer.',
  counterexample: 'Typ een getal en druk op Controleer.',
  table: 'Klik op de cellen om Waar of Onwaar te kiezen en druk daarna op Controleer.',
  order: 'Zet de stappen in de juiste volgorde en druk daarna op Controleer.',
}[task.value.kind]))

const wrongCells = computed(() => new Set(
  (feedback.value?.wrongCells ?? []).map(cell => `${cell.row}:${cell.column}`),
))

watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

function resetTask() {
  const current = task.value
  selectedChoice.value = null
  answer.value = ''
  tableValues.value = current.kind === 'table'
    ? current.rows.map(row => row.expected.map(() => null))
    : []
  orderSteps.value = current.kind === 'order' ? shuffledSteps(current.steps) : []
  feedback.value = null
}
watch(task, resetTask, { immediate: true })

function clearWrong() {
  if (feedback.value && feedback.value.kind !== 'correct') feedback.value = null
}

function choose(choiceIndex) {
  if (solved.value) return
  selectedChoice.value = choiceIndex
  clearWrong()
}

function toggleCell(rowIndex, columnIndex) {
  if (solved.value) return
  const rows = tableValues.value.map(row => [...row])
  const current = rows[rowIndex]?.[columnIndex]
  if (current === undefined) return
  rows[rowIndex][columnIndex] = current === null ? true : !current
  tableValues.value = rows
  clearWrong()
}

function cellLabel(rowIndex, columnIndex) {
  return `Rij ${rowIndex + 1}, ${task.value.columns[columnIndex]}`
}

function cellText(value) {
  return value === null || value === undefined ? '?' : value ? 'Waar' : 'Onwaar'
}

function moveStep(stepIndex, direction) {
  if (solved.value) return
  const target = stepIndex + direction
  if (target < 0 || target >= orderSteps.value.length) return
  const next = [...orderSteps.value]
  ;[next[stepIndex], next[target]] = [next[target], next[stepIndex]]
  orderSteps.value = next
  clearWrong()
}

function focusFirstControl() {
  const selector = {
    statement: '.logic-lab__choice:not([disabled])',
    counterexample: '.logic-lab__input',
    table: '.logic-lab__cell:not([disabled])',
    order: '.logic-lab__step-button:not([disabled])',
  }[task.value.kind]
  rootElement.value?.querySelector(selector)?.focus({ preventScroll: true })
}

async function submit() {
  if (solved.value) return
  const current = task.value
  if (current.kind === 'statement') {
    feedback.value = checkStatement(selectedChoice.value, current)
  } else if (current.kind === 'counterexample') {
    feedback.value = checkCounterexample(answer.value, current)
  } else if (current.kind === 'table') {
    feedback.value = checkTruthTable(tableValues.value, current)
  } else {
    feedback.value = checkOrder(orderSteps.value, current)
  }
  await nextTick()
  if (feedback.value.kind === 'correct') nextButton.value?.focus({ preventScroll: true })
  else focusFirstControl()
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  resetTask()
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div ref="rootElement" class="logic-lab" :class="`logic-lab--${task.kind}`"
    :data-task="index + 1" :data-task-count="tasks.length" :data-task-type="task.kind" :data-phase="phase">
    <div v-if="showPrompt" class="logic-lab__prompt-slot">
      <slot name="prompt" />
    </div>

    <div class="logic-lab__head">
      <p class="logic-lab__progress">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <p class="logic-lab__prompt"><MathText :text="task.prompt" /></p>
    </div>

    <form class="logic-lab__form" @submit.prevent="submit">
      <div class="logic-lab__work">
        <template v-if="task.kind === 'statement'">
          <div class="logic-lab__choices" role="group" aria-label="Kies een antwoord">
            <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
              class="logic-lab__choice"
              :class="{
                'logic-lab__choice--selected': selectedChoice === choiceIndex,
                'logic-lab__choice--correct': solved && selectedChoice === choiceIndex,
                'logic-lab__choice--incorrect': hasError && selectedChoice === choiceIndex,
              }"
              :data-choice="choiceIndex" :aria-pressed="selectedChoice === choiceIndex"
              :disabled="solved" @click="choose(choiceIndex)">
              <span class="logic-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
              <MathText class="logic-lab__choice-text" :text="choice" />
            </button>
          </div>
        </template>

        <template v-else-if="task.kind === 'counterexample'">
          <div class="logic-lab__answer">
            <label :for="inputId" class="logic-lab__label">Jouw getal</label>
            <input :id="inputId" v-model="answer" class="logic-lab__input" type="text"
              inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
              :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId"
              @input="clearWrong" />
          </div>
        </template>

        <template v-else-if="task.kind === 'table'">
          <div class="logic-lab__table-wrap">
            <table class="logic-lab__table">
              <thead>
                <tr>
                  <th v-for="variable in task.variables" :key="variable" scope="col">{{ variable }}</th>
                  <th v-for="(column, columnIndex) in task.columns" :key="columnIndex" scope="col"><MathText :text="column" /></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, rowIndex) in task.rows" :key="rowIndex">
                  <td v-for="(value, valueIndex) in row.values" :key="valueIndex"
                    class="logic-lab__value">{{ value ? 'Waar' : 'Onwaar' }}</td>
                  <td v-for="(_, columnIndex) in row.expected" :key="columnIndex" class="logic-lab__cell-cell">
                    <button type="button" class="logic-lab__cell"
                      :class="{
                        'logic-lab__cell--filled': tableValues[rowIndex]?.[columnIndex] !== null,
                        'logic-lab__cell--wrong': wrongCells.has(`${rowIndex}:${columnIndex}`),
                      }"
                      :data-row="rowIndex" :data-column="columnIndex"
                      :data-value="tableValues[rowIndex]?.[columnIndex] === null ? '' : String(tableValues[rowIndex]?.[columnIndex])"
                      :aria-label="cellLabel(rowIndex, columnIndex)"
                      :disabled="solved" @click="toggleCell(rowIndex, columnIndex)">
                      {{ cellText(tableValues[rowIndex]?.[columnIndex]) }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>

        <template v-else-if="task.kind === 'order'">
          <ol class="logic-lab__steps">
            <li v-for="(step, stepIndex) in orderSteps" :key="step" class="logic-lab__step">
              <span class="logic-lab__step-text"><MathText :text="step" /></span>
              <span class="logic-lab__step-controls">
                <button type="button" class="logic-lab__step-button" :data-step="stepIndex" data-direction="up"
                  :aria-label="`Stap ${stepIndex + 1} omhoog`"
                  :disabled="solved || stepIndex === 0" @click="moveStep(stepIndex, -1)">omhoog</button>
                <button type="button" class="logic-lab__step-button" :data-step="stepIndex" data-direction="down"
                  :aria-label="`Stap ${stepIndex + 1} omlaag`"
                  :disabled="solved || stepIndex === orderSteps.length - 1" @click="moveStep(stepIndex, 1)">omlaag</button>
              </span>
            </li>
          </ol>
        </template>
      </div>

      <div class="logic-lab__side">
        <div :id="feedbackId" class="logic-lab__feedback" role="status" aria-atomic="true"
          :data-verdict="phase">
          <template v-if="solved">
            <p class="logic-lab__verdict logic-lab__verdict--correct">
              <PhCheck aria-hidden="true" />
              <span>Juist!</span>
            </p>
            <p class="logic-lab__explanation"><MathText :text="task.explanation" /></p>
          </template>
          <template v-else-if="feedback">
            <p class="logic-lab__verdict logic-lab__verdict--incorrect">
              <PhX aria-hidden="true" />
              <span>Nog niet.</span>
            </p>
            <p v-if="feedback.kind === 'incomplete'" class="logic-lab__message">
              Vul eerst alle cellen in.
            </p>
            <p v-else-if="feedback.message && feedback.message !== 'Niet juist.'" class="logic-lab__message">
              {{ feedback.message }}
            </p>
            <p class="logic-lab__hint"><MathText :text="hintText" /></p>
          </template>
          <p v-else class="logic-lab__instruction">{{ instruction }}</p>
        </div>

        <div class="logic-lab__actions">
          <button v-if="!solved" type="submit" class="btn btn-ghost logic-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost logic-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<style scoped>
.logic-lab {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  width: 100%;
  max-width: 68rem;
  min-width: 0;
  min-height: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.55vw, 24px);
  line-height: 1.2;
}
.logic-lab p { margin: 0; }
.logic-lab__prompt-slot {
  width: 100%;
  min-width: 0;
}
.logic-lab__prompt-slot :deep(.lab-prompt) {
  max-width: 74ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.logic-lab__head {
  display: grid;
  justify-items: center;
  gap: clamp(2px, .6dvh, 8px);
  width: 100%;
  min-width: 0;
}
.logic-lab__progress { font-weight: 650; text-align: center; }
.logic-lab__prompt {
  max-width: 72ch;
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 650;
  text-align: center;
  overflow-wrap: anywhere;
}
.logic-lab__form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(4px, 1.1dvh, 12px);
  width: 100%;
  min-width: 0;
}
.logic-lab--table .logic-lab__form {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
  align-items: start;
  column-gap: clamp(10px, 2vw, 32px);
}
.logic-lab__work {
  display: grid;
  justify-items: stretch;
  align-content: center;
  gap: clamp(4px, 1dvh, 10px);
  min-width: 0;
}
.logic-lab__side {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1dvh, 10px);
  min-width: 0;
}
.logic-lab__choices {
  display: grid;
  gap: 4px;
  width: min(100%, 48rem);
  margin-inline: auto;
  min-width: 0;
}
.logic-lab__choice {
  display: grid;
  grid-template-columns: 1.4em minmax(0, 1fr);
  align-items: center;
  gap: .4em;
  min-width: 44px;
  min-height: 48px;
  padding: .22em .6em;
  border-bottom: 2px solid var(--abc-rule);
  border-radius: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: clamp(17px, 1.7vw, 26px);
  font-weight: 600;
  line-height: 1.15;
  text-align: start;
  cursor: pointer;
}
.logic-lab__choice:hover:not(:disabled) { background: var(--color-digital-soft); }
.logic-lab__choice:disabled { cursor: default; }
.logic-lab__choice--selected { border-color: var(--color-digital); background: var(--color-digital-soft); }
.logic-lab__choice--incorrect { border-color: var(--color-presentation); background: var(--color-presentation-soft); }
.logic-lab__choice--correct { border-color: var(--color-workbook); background: var(--color-workbook-soft); }
.logic-lab__choice:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.logic-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.logic-lab__choice-text { min-width: 0; }
.logic-lab__answer {
  display: grid;
  gap: 4px;
  width: min(100%, 34rem);
  margin-inline: auto;
  min-width: 0;
}
.logic-lab__label { font-weight: 650; }
.logic-lab__input {
  width: 100%;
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
.logic-lab__input:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.logic-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.logic-lab__input:read-only { background: var(--color-panel-muted); }
.logic-lab__table-wrap {
  width: 100%;
  min-width: 0;
  overflow-x: auto;
}
.logic-lab__table {
  width: 100%;
  border-collapse: collapse;
  font-size: clamp(14px, 1.25vw, 20px);
  font-variant-numeric: tabular-nums;
}
.logic-lab__table th,
.logic-lab__table td {
  padding: 2px 6px;
  border-bottom: 1px solid var(--abc-rule);
  text-align: center;
  white-space: nowrap;
}
.logic-lab__table thead th {
  color: var(--color-digital);
  font-weight: 700;
  border-bottom: 2px solid var(--color-line);
}
.logic-lab__value { color: var(--color-ink); font-weight: 600; }
.logic-lab__table td.logic-lab__cell-cell { padding: 1px 4px; }
.logic-lab__cell {
  min-width: 5.2em;
  min-height: 38px;
  padding: .1em .5em;
  border: 2px solid var(--color-line);
  border-radius: 0;
  color: var(--color-ink);
  background: var(--color-panel);
  font: inherit;
  font-weight: 650;
  line-height: 1.1;
  cursor: pointer;
}
.logic-lab__cell:hover:not(:disabled) { background: var(--color-digital-soft); }
.logic-lab__cell--filled { border-color: var(--color-digital); }
.logic-lab__cell--wrong {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
  color: var(--color-presentation);
}
.logic-lab__cell:disabled { cursor: default; }
.logic-lab__cell:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.logic-lab__steps {
  display: grid;
  gap: 4px;
  width: min(100%, 62rem);
  margin: 0 auto;
  padding: 0;
  list-style-position: inside;
  font-size: clamp(14px, 1.35vw, 21px);
  line-height: 1.18;
}
.logic-lab__step {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding-block: 2px;
  border-bottom: 1px solid var(--abc-rule);
  font-weight: 600;
}
.logic-lab__step-text { min-width: 0; overflow-wrap: anywhere; }
.logic-lab__step-controls {
  display: flex;
  gap: 4px;
  flex: 0 0 auto;
}
.logic-lab__step-button {
  min-width: 44px;
  min-height: 36px;
  padding: .15em .45em;
  border: 2px solid var(--color-line);
  border-radius: 0;
  color: var(--color-ink);
  background: var(--color-panel);
  font: inherit;
  font-size: .78em;
  font-weight: 650;
  cursor: pointer;
}
.logic-lab__step-button:hover:not(:disabled) { background: var(--color-digital-soft); }
.logic-lab__step-button:disabled { color: var(--color-ink-soft); opacity: .55; cursor: default; }
.logic-lab__step-button:focus-visible { outline: 3px solid var(--color-digital); outline-offset: 2px; }
.logic-lab__feedback {
  display: grid;
  justify-items: center;
  gap: 2px;
  width: 100%;
  min-height: 1.4em;
  text-align: center;
}
.logic-lab--table .logic-lab__feedback { justify-items: start; text-align: start; }
.logic-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 750;
  overflow-wrap: anywhere;
}
.logic-lab__verdict svg { flex: 0 0 auto; width: 1.1em; height: 1.1em; }
.logic-lab__verdict--correct { color: var(--color-workbook); }
.logic-lab__verdict--incorrect { color: var(--color-presentation); }
.logic-lab__instruction,
.logic-lab__message,
.logic-lab__hint,
.logic-lab__explanation {
  max-width: 66ch;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.logic-lab__message { color: var(--color-presentation); }
.logic-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
  text-align: start;
}
.logic-lab__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
}
.logic-lab__check,
.logic-lab__next {
  min-height: 44px;
  padding-block: 4px 8px;
  white-space: nowrap;
}
.logic-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: de tabel met 8 rijen blijft volledig in beeld. */
@media (max-height: 560px) {
  .logic-lab {
    gap: 2px;
    font-size: clamp(12.5px, 1.5vw, 14px);
  }
  .logic-lab__prompt-slot :deep(.lab-prompt) { font-size: clamp(11.5px, 1.4vw, 13px); line-height: 1.12; }
  .logic-lab__prompt { font-size: clamp(14px, 1.5vw, 16px); line-height: 1.12; }
  .logic-lab__progress { font-size: clamp(12px, 1.4vw, 14px); }
  .logic-lab__form { gap: 2px; }
  .logic-lab--table .logic-lab__form { column-gap: 12px; }
  .logic-lab__work,
  .logic-lab__side { gap: 2px; }
  .logic-lab__choice {
    min-height: 44px;
    padding: .1em .5em;
    font-size: clamp(13px, 1.5vw, 16px);
  }
  .logic-lab__choices { gap: 1px; }
  .logic-lab__answer { gap: 1px; }
  .logic-lab__input { min-height: 44px; font-size: clamp(16px, 2.1vw, 20px); }
  .logic-lab__table { font-size: clamp(11px, 1.15vw, 13px); }
  .logic-lab__table th,
  .logic-lab__table td,
  .logic-lab__table td.logic-lab__cell-cell { padding: 0 4px; }
  .logic-lab__cell {
    min-height: 28px;
    padding: 0 .35em;
    border-width: 1px;
    font-size: inherit;
  }
  .logic-lab__steps { gap: 1px; }
  .logic-lab__step {
    padding-block: 0;
    gap: 4px;
    font-size: clamp(11.5px, 1.3vw, 13px);
    line-height: 1.13;
  }
  .logic-lab__step-button {
    min-width: 44px;
    min-height: 30px;
    padding: 0 .3em;
    font-size: clamp(10.5px, 1.15vw, 12px);
  }
  .logic-lab__verdict { font-size: clamp(14px, 1.6vw, 17px); }
  .logic-lab__instruction,
  .logic-lab__message,
  .logic-lab__hint,
  .logic-lab__explanation { font-size: clamp(11.5px, 1.25vw, 13px); line-height: 1.13; }
  .logic-lab__actions { min-height: 36px; }
  .logic-lab__check,
  .logic-lab__next {
    min-height: 36px;
    padding-block: 2px 6px;
    font-size: clamp(13px, 1.5vw, 16px);
  }
}
</style>
