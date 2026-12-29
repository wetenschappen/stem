<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import { checkAngleInput, formatAngle } from './angles.js'
import AngleFigure from './AngleFigure.vue'

// Eén opgave tegelijk: de leerling rekent op papier, typt de hoek in graden en
// controleert. Na een fout blijft de invoer staan; een juiste hoek verschijnt
// ook op de figuur.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.angles.defaults.tasks },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`
const index = ref(0)
const answer = ref('')
const feedback = ref(null)
const field = ref(null)
const nextButton = ref(null)

const task = computed(() => props.tasks[index.value])
const last = computed(() => index.value === props.tasks.length - 1)
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => solved.value ? 'correct' : feedback.value?.kind ?? 'idle')
const unknownIndex = computed(() => task.value.arcs.findIndex(arc => arc.unknown))
const displayArcs = computed(() => task.value.arcs.map((arc, i) => i === unknownIndex.value
  ? { ...arc, label: solved.value ? formatAngle(task.value.answer) : arc.label, unknown: !solved.value }
  : arc))
const hintText = computed(() => task.value.hint
  || 'Kijk welke hoeken samen een gestrekte hoek (180°) of een rechte hoek (90°) vormen en welke hoeken overstaand zijn.')
const figureDescription = computed(() => {
  if (task.value.description) return task.value.description
  const parts = displayArcs.value.map(arc => arc.unknown
    ? 'Gevraagd: de hoek met het vraagteken.'
    : `Aangeduid: ${arc.label}.`)
  return `Hoekfiguur bij opgave ${index.value + 1} van ${props.tasks.length}. ${parts.join(' ')}`
})

watch(() => task.value.prompt, text => emit('update:title', text), { immediate: true })

async function submit() {
  if (solved.value) return
  feedback.value = checkAngleInput(answer.value, task.value.answer)
  if (feedback.value.kind === 'correct') {
    await nextTick()
    nextButton.value?.focus({ preventScroll: true })
  } else {
    await nextTick()
    field.value?.focus({ preventScroll: true })
  }
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  answer.value = ''
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="angle-lab" :data-task="index + 1" :data-task-count="tasks.length" :data-phase="phase">
    <div v-if="showPrompt" class="angle-lab__prompt">
      <slot name="prompt" />
    </div>

    <div class="angle-lab__visual">
      <p class="angle-lab__progress">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <AngleFigure class="angle-lab__figure" :rays="task.rays" :arcs="displayArcs"
        :ray-labels="task.rayLabels ?? []" :description="figureDescription" />
    </div>

    <div class="angle-lab__work">
      <form class="angle-lab__answer" @submit.prevent="submit">
        <label :for="inputId" class="angle-lab__label">Jouw antwoord</label>
        <div class="angle-lab__row">
          <span class="angle-lab__field">
            <input :id="inputId" ref="field" v-model="answer" class="angle-lab__input" type="text"
              inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"
              :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
            <span class="angle-lab__unit" aria-hidden="true">°</span>
          </span>
          <button v-if="!solved" type="submit" class="btn btn-ghost angle-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost angle-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <div :id="feedbackId" class="angle-lab__feedback" role="status" aria-atomic="true" :data-verdict="phase">
        <template v-if="solved">
          <p class="angle-lab__verdict angle-lab__verdict--correct">
            <PhCheck aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="angle-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <template v-else-if="feedback?.kind === 'incorrect'">
          <p class="angle-lab__verdict angle-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="angle-lab__hint"><MathText :text="hintText" /></p>
        </template>
        <template v-else-if="feedback">
          <p class="angle-lab__verdict angle-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
        </template>
        <p v-else class="angle-lab__instruction">Reken eerst op papier en typ dan je antwoord in graden.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.angle-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.15fr) minmax(250px, 1fr);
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
.angle-lab p { margin: 0; }
.angle-lab__prompt { grid-column: 1 / -1; min-width: 0; }
.angle-lab__prompt :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.angle-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.angle-lab__progress {
  font-weight: 650;
  text-align: center;
}
.angle-lab__figure { width: min(100%, 28rem); }
.angle-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.angle-lab__answer {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.angle-lab__label { font-weight: 650; }
.angle-lab__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.angle-lab__field {
  display: flex;
  flex: 1 1 8rem;
  align-items: center;
  gap: .25em;
  min-width: 0;
}
.angle-lab__input {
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
.angle-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.angle-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.angle-lab__input:read-only { background: var(--color-panel-muted); }
.angle-lab__unit {
  flex: 0 0 auto;
  font-size: clamp(22px, 2.2vw, 34px);
  font-weight: 700;
  line-height: 1;
}
.angle-lab__check,
.angle-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.angle-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
}
.angle-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
}
.angle-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.angle-lab__verdict--correct { color: var(--color-workbook); }
.angle-lab__verdict--incorrect { color: var(--color-presentation); }
.angle-lab__instruction,
.angle-lab__hint,
.angle-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.angle-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.angle-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

/* Kort, maar ondersteund desktopvenster: figuur en opdracht blijven samen in beeld. */
@media (max-height: 560px) {
  .angle-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .angle-lab__prompt :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .angle-lab__figure { width: min(100%, 17rem); }
  .angle-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .angle-lab__label,
  .angle-lab__instruction,
  .angle-lab__hint,
  .angle-lab__explanation { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .angle-lab__verdict { font-size: clamp(14px, 1.8vw, 17px); }
  .angle-lab__check,
  .angle-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
