<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import { integerLabel } from './number-line.js'
import { intervalDescription, intervalLatex } from './intervals.js'
import NumberLineFigure from './NumberLineFigure.vue'

// Eén opgave tegelijk: de leerling rekent op papier, kiest een interval en
// ziet dat meteen op de getallenas. Controleer beoordeelt pas op vraag.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.intervals.defaults.tasks },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const index = ref(0)
const task = computed(() => props.tasks[index.value])
const last = computed(() => index.value === props.tasks.length - 1)
const selected = ref(null)
const phase = ref('choose')
const action = ref(null)

const solved = computed(() => phase.value === 'correct')
const wrong = computed(() => phase.value === 'incorrect')

const selectedInterval = computed(() => task.value.choices[selected.value] ?? null)
watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

const axisDescription = computed(() => {
  const [min, max] = task.value.domain
  const pieces = task.value.divisions === 1
    ? 'een streepje per eenheid'
    : `${task.value.divisions} gelijke stukken per eenheid`
  return `Getallenas van ${integerLabel(min)} tot ${integerLabel(max)} met ${pieces}.`
})
const figureDescription = computed(() => selectedInterval.value
  ? `${axisDescription.value} ${intervalDescription(selectedInterval.value, task.value.divisions)}`
  : `${axisDescription.value} Er is nog geen interval gekozen.`)

const hintText = computed(() => task.value.hint
  || 'Kijk welke grenzen bij de oplossing horen en of ze open of gesloten zijn.')

function choose(choiceIndex) {
  if (solved.value || selected.value === choiceIndex) return
  selected.value = choiceIndex
  phase.value = 'choose'
}

async function check() {
  if (selected.value === null || solved.value) return
  const correct = selected.value === task.value.answerIndex
  phase.value = correct ? 'correct' : 'incorrect'
  if (correct) {
    await nextTick()
    action.value?.focus({ preventScroll: true })
  }
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  selected.value = null
  phase.value = 'choose'
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="interval-lab" :data-task="index + 1" :data-task-count="tasks.length" :data-phase="phase">
    <slot v-if="showPrompt" name="prompt" />
    <div class="interval-lab__visual">
      <p class="interval-lab__progress">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <NumberLineFigure class="interval-lab__figure" :domain="task.domain" :divisions="task.divisions"
        :interval="selectedInterval" :description="figureDescription" />
    </div>

    <div class="interval-lab__work">
      <div class="interval-lab__choices" role="group" aria-label="Kies de oplossingsverzameling">
        <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
          class="interval-lab__choice"
          :class="{
            'interval-lab__choice--selected': selected === choiceIndex,
            'interval-lab__choice--incorrect': wrong && selected === choiceIndex,
            'interval-lab__choice--correct': solved && selected === choiceIndex,
          }"
          :data-index="choiceIndex"
          :data-choice="choiceIndex"
          :aria-pressed="selected === choiceIndex"
          :aria-label="intervalDescription(choice, task.divisions)"
          :aria-disabled="solved ? 'true' : undefined"
          @click="choose(choiceIndex)">
          <span class="interval-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
          <MathText class="interval-lab__choice-text" :text="inlineMath(intervalLatex(choice, task.divisions))" />
          <span v-if="wrong && selected === choiceIndex" class="interval-lab__choice-mark" aria-hidden="true">×</span>
          <span v-else-if="solved && selected === choiceIndex" class="interval-lab__choice-mark" aria-hidden="true">✓</span>
          <span v-else-if="selected === choiceIndex" class="interval-lab__choice-mark" aria-hidden="true">●</span>
        </button>
      </div>

      <div class="interval-lab__feedback" role="status" aria-atomic="true" :data-verdict="phase">
        <template v-if="solved">
          <p class="interval-lab__verdict interval-lab__verdict--correct">
            <PhCheck aria-hidden="true" />
            <span>Juist!</span>
          </p>
          <p class="interval-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <template v-else-if="wrong">
          <p class="interval-lab__verdict interval-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>Nog niet.</span>
          </p>
          <p class="interval-lab__hint"><MathText :text="hintText" /></p>
        </template>
        <p v-else class="interval-lab__instruction">
          {{ selected === null ? 'Kies een interval.' : 'Druk op Controleer.' }}
        </p>
      </div>

      <div class="interval-lab__actions">
        <button v-if="!solved" type="button" class="btn btn-ghost interval-lab__check"
          :disabled="selected === null" @click="check">
          Controleer <PhCheck aria-hidden="true" />
        </button>
        <button v-else ref="action" type="button" class="btn btn-ghost interval-lab__next" @click="advance">
          <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
          <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.interval-lab {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  width: 100%;
  max-width: 64rem;
  min-width: 0;
  min-height: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.interval-lab p { margin: 0; }
.interval-lab > .lab-prompt {
  max-width: 72ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.interval-lab__visual {
  display: grid;
  justify-items: center;
  gap: clamp(2px, .8dvh, 8px);
  width: 100%;
  min-width: 0;
}
.interval-lab__progress {
  font-weight: 650;
  text-align: center;
}
.interval-lab__work {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: clamp(4px, 1.1dvh, 12px);
  width: min(100%, 58rem);
  min-width: 0;
  margin-inline: auto;
  padding-block-start: clamp(4px, 1.4dvh, 16px);
}
.interval-lab__choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 12px;
  width: 100%;
  min-width: 0;
}
.interval-lab__choice {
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
  font-size: clamp(17px, 1.7vw, 26px);
  font-weight: 600;
  line-height: 1.15;
  text-align: start;
  cursor: pointer;
}
.interval-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.interval-lab__choice[aria-disabled='true'] { cursor: default; }
.interval-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.interval-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.interval-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.interval-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.interval-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.interval-lab__choice-text { min-width: 0; }
.interval-lab__choice-mark {
  justify-self: center;
  font-weight: 800;
  line-height: 1;
}
.interval-lab__feedback {
  display: grid;
  justify-items: center;
  gap: 2px;
  width: 100%;
  min-height: 1.25em;
  text-align: center;
}
.interval-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-size: clamp(17px, 1.75vw, 27px);
  font-weight: 750;
}
.interval-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.interval-lab__verdict--correct { color: var(--color-workbook); }
.interval-lab__verdict--incorrect { color: var(--color-presentation); }
.interval-lab__instruction,
.interval-lab__hint,
.interval-lab__explanation {
  max-width: 62ch;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.interval-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
  text-align: start;
}
.interval-lab__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
}
.interval-lab__actions .btn {
  min-height: 44px;
  padding-block: 4px 8px;
}

/* Kort, maar ondersteund desktopvenster: één toestand past op het scherm. */
@media (max-height: 560px) {
  .interval-lab { gap: 2px; }
  .interval-lab > .lab-prompt { font-size: 13px; line-height: 1.12; }
  .interval-lab__visual { gap: 1px; }
  .interval-lab__work { gap: 2px; padding-block-start: 2px; }
  .interval-lab__choices { gap: 2px 8px; }
  .interval-lab__choice { padding: .1em .4em; font-size: clamp(15px, 1.6vw, 18px); }
  .interval-lab__verdict { font-size: clamp(15px, 1.6vw, 18px); }
  .interval-lab__instruction,
  .interval-lab__hint,
  .interval-lab__explanation { font-size: clamp(12.5px, 1.45vw, 14px); line-height: 1.12; }
}
</style>
