<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkChoice, checkTrigInput } from './trigonometry.js'
import UnitCircleFigure from './UnitCircleFigure.vue'

// Eén opgave tegelijk: de leerling bepaalt de waarde op de goniometrische
// cirkel, typt een exacte waarde of kiest een bewering en controleert.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.trigonometry.defaults.tasks },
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

const tasks = computed(() => (props.tasks?.length ? props.tasks : labTypes.trigonometry.defaults.tasks))
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const isChoice = computed(() => task.value.kind === 'choice')
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => (solved.value ? 'correct' : feedback.value?.kind ?? 'idle'))
const compactChoices = computed(() => isChoice.value
  && task.value.choices?.every(choice => String(choice).length <= 10))
const hintText = computed(() => task.value.hint
  || (task.value.asked
    ? `Kijk naar de speciale hoek en het teken van ${task.value.asked} in dit kwadrant.`
    : 'Kijk naar de tekens van sin α en cos α in dit kwadrant.'))

watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })
watch(() => task.value.id, () => {
  answer.value = ''
  selected.value = null
  feedback.value = null
})

function choose(choiceIndex) {
  if (solved.value) return
  selected.value = choiceIndex
  if (feedback.value) feedback.value = null
}

async function submit() {
  if (solved.value) return
  feedback.value = task.value.kind === 'value'
    ? checkTrigInput(answer.value, task.value.expected)
    : checkChoice(selected.value, task.value.answerIndex)
  await nextTick()
  if (feedback.value.kind === 'correct') {
    nextButton.value?.focus({ preventScroll: true })
  } else if (task.value.kind === 'value') {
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
  <div class="trigonometry-lab" :data-task="index + 1" :data-task-count="tasks.length"
    :data-task-id="task.id" :data-phase="phase">
    <div v-if="showPrompt" class="trigonometry-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="trigonometry-lab__visual">
      <p class="trigonometry-lab__progress" data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <UnitCircleFigure class="trigonometry-lab__figure" :angle="task.angle"
        :reference-angle="task.referenceAngle ?? null" :description="task.description ?? ''" />
    </div>

    <div class="trigonometry-lab__work">
      <form v-if="!isChoice" class="trigonometry-lab__answer" @submit.prevent="submit">
        <label :for="inputId" class="trigonometry-lab__label">Jouw antwoord</label>
        <div class="trigonometry-lab__row">
          <input :id="inputId" ref="field" v-model="answer" class="trigonometry-lab__input" type="text"
            inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false"
            placeholder="bv. 1/2 of sqrt(3)/2"
            :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
          <button v-if="!solved" type="submit" class="btn btn-ghost trigonometry-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost trigonometry-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <template v-else>
        <div class="trigonometry-lab__choices" role="group" aria-label="Kies een antwoord"
          :class="{ 'trigonometry-lab__choices--compact': compactChoices }">
          <button v-for="(choice, choiceIndex) in task.choices" :key="choiceIndex" type="button"
            class="trigonometry-lab__choice"
            :class="{
              'trigonometry-lab__choice--selected': selected === choiceIndex && !solved,
              'trigonometry-lab__choice--incorrect': feedback?.kind === 'incorrect' && selected === choiceIndex,
              'trigonometry-lab__choice--correct': solved && choiceIndex === task.answerIndex,
            }"
            :data-choice="choiceIndex"
            :aria-pressed="selected === choiceIndex"
            :aria-disabled="solved ? 'true' : undefined"
            @click="choose(choiceIndex)">
            <span class="trigonometry-lab__choice-number" aria-hidden="true">{{ choiceIndex + 1 }}</span>
            <MathText class="trigonometry-lab__choice-text" :text="choice" />
            <span v-if="solved && choiceIndex === task.answerIndex"
              class="trigonometry-lab__choice-mark" aria-hidden="true">✓</span>
            <span v-else-if="feedback?.kind === 'incorrect' && selected === choiceIndex"
              class="trigonometry-lab__choice-mark" aria-hidden="true">×</span>
            <span v-else-if="selected === choiceIndex && !solved"
              class="trigonometry-lab__choice-mark" aria-hidden="true">●</span>
          </button>
        </div>
        <div class="trigonometry-lab__actions">
          <button v-if="!solved" type="button" class="btn btn-ghost trigonometry-lab__check" @click="submit">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost trigonometry-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </template>

      <div :id="feedbackId" class="trigonometry-lab__feedback" role="status" aria-atomic="true"
        :data-verdict="phase">
        <template v-if="solved">
          <p class="trigonometry-lab__verdict trigonometry-lab__verdict--correct">
            <PhCheck aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="trigonometry-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <template v-else-if="feedback?.kind === 'incorrect'">
          <p class="trigonometry-lab__verdict trigonometry-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="trigonometry-lab__hint"><MathText :text="hintText" /></p>
        </template>
        <template v-else-if="feedback">
          <p class="trigonometry-lab__verdict trigonometry-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
        </template>
        <p v-else class="trigonometry-lab__instruction">
          {{ isChoice ? 'Kies een antwoord en druk op Controleer.' : 'Reken eerst op papier, typ dan je antwoord en druk op Controleer.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.trigonometry-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.05fr) minmax(260px, 1fr);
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
.trigonometry-lab p { margin: 0; }
.trigonometry-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.trigonometry-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.trigonometry-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.trigonometry-lab__progress {
  font-weight: 650;
  text-align: center;
}
.trigonometry-lab__figure { width: min(100%, 28rem); }
.trigonometry-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.trigonometry-lab__answer {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.trigonometry-lab__label { font-weight: 650; }
.trigonometry-lab__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.trigonometry-lab__input {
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
.trigonometry-lab__input::placeholder { color: var(--color-line); opacity: .85; font-weight: 500; }
.trigonometry-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.trigonometry-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.trigonometry-lab__input:read-only { background: var(--color-panel-muted); }
.trigonometry-lab__choices {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  min-width: 0;
}
.trigonometry-lab__choices--compact {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 10px;
}
.trigonometry-lab__choice {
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
.trigonometry-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.trigonometry-lab__choice[aria-disabled='true'] { cursor: default; }
.trigonometry-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.trigonometry-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.trigonometry-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.trigonometry-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.trigonometry-lab__choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-weight: 700;
  text-align: center;
}
.trigonometry-lab__choice-text { min-width: 0; }
.trigonometry-lab__choice-mark {
  justify-self: center;
  font-weight: 800;
  line-height: 1;
}
.trigonometry-lab__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.trigonometry-lab__check,
.trigonometry-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.trigonometry-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
}
.trigonometry-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
}
.trigonometry-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.trigonometry-lab__verdict--correct { color: var(--color-workbook); }
.trigonometry-lab__verdict--incorrect { color: var(--color-presentation); }
.trigonometry-lab__instruction,
.trigonometry-lab__hint,
.trigonometry-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.trigonometry-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.trigonometry-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .trigonometry-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .trigonometry-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .trigonometry-lab__figure { width: min(100%, 17rem); }
  .trigonometry-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .trigonometry-lab__label,
  .trigonometry-lab__instruction,
  .trigonometry-lab__hint,
  .trigonometry-lab__explanation { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .trigonometry-lab__verdict { font-size: clamp(14px, 1.8vw, 17px); }
  .trigonometry-lab__choice { min-height: 44px; font-size: clamp(13px, 1.8vw, 17px); }
  .trigonometry-lab__check,
  .trigonometry-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
