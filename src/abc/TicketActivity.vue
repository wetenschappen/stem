<script setup>
import { computed, nextTick, ref } from 'vue'
import { PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { useThinkTimer } from '../composables/useThinkTimer.js'
import ActivityText from './ActivityText.vue'
import GasVolumeComparison from './GasVolumeComparison.vue'
import FunctionFigure from '../labs/FunctionFigure.vue'

const props = defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
  revealed: { type: Boolean, default: false },
})
const emit = defineEmits(['update:revealed'])

const heading = ref(null)
const timerToggle = ref(null)
const answerRegion = ref(null)
const questionIndex = ref(0)
const selectedOption = ref(null)
const isRecall = computed(() => props.card.kind === 'recall')
const isExit = computed(() => props.card.kind === 'exit')
const questions = computed(() => isRecall.value && Array.isArray(props.card.questions) ? props.card.questions : null)
const hasQuestionSequence = computed(() => Boolean(questions.value?.length))
const questionCount = computed(() => questions.value?.length ?? 1)
const currentQuestion = computed(() => {
  if (!questions.value?.length) return props.card
  return questions.value[Math.min(questionIndex.value, questions.value.length - 1)]
})
const visualization = computed(() => currentQuestion.value.visualization)
const duration = computed(() => props.card?.thinkSeconds ?? 40)
const {
  secondsLeft, running, started: timerStarted, status: timerStatus, clock, progress,
  toggle: toggleThinkTimer, reset: clearTimer,
} = useThinkTimer(duration)
const isGasVolume = computed(() => visualization.value?.type === 'gas-volume')
const isLinearFunction = computed(() => visualization.value?.type === 'linear-function')
const hasVisualization = computed(() => isGasVolume.value || isLinearFunction.value)
const canRevealAnswer = computed(() => !hasQuestionSequence.value || secondsLeft.value === 0)
const hasNextQuestion = computed(() => hasQuestionSequence.value && questionIndex.value < questionCount.value - 1)
const canAdvanceQuestion = computed(() => hasNextQuestion.value && canRevealAnswer.value && props.revealed)
const hasSelection = computed(() => selectedOption.value !== null)
const choiceFeedback = computed(() => {
  if (!hasSelection.value) return ''
  const correct = props.card.answerIndex + 1
  if (selectedOption.value === props.card.answerIndex) return `Keuze ${correct} is juist.`
  return `Keuze ${selectedOption.value + 1} is onjuist. Keuze ${correct} is juist.`
})

function resetTimer() {
  clearTimer()
  if (hasQuestionSequence.value && props.revealed) emit('update:revealed', false)
}
function toggleTimer() {
  if (hasQuestionSequence.value && secondsLeft.value === 0 && props.revealed) emit('update:revealed', false)
  toggleThinkTimer()
}
async function toggleReveal() {
  if (props.revealed) {
    emit('update:revealed', false)
    return
  }
  if (!canRevealAnswer.value) return

  emit('update:revealed', true)
  await nextTick()

  const answer = answerRegion.value?.querySelector('.feedback-answer')
  if (!answer || window.innerWidth > 900) return

  const toolbarBottom = document.querySelector('.toolbar')?.getBoundingClientRect().bottom ?? 0
  const visibleTop = Math.max(8, toolbarBottom + 8)
  const visibleBottom = window.innerHeight - 8
  const answerBounds = answer.getBoundingClientRect()
  const availableHeight = visibleBottom - visibleTop
  let contentTop = answerBounds.top
  let contentBottom = answerBounds.bottom
  const revealButton = answerRegion.value?.parentElement?.querySelector('.ticket-reveal')
  const revealBounds = revealButton?.getBoundingClientRect()
  if (revealBounds) {
    const combinedTop = Math.min(contentTop, revealBounds.top)
    const combinedBottom = Math.max(contentBottom, revealBounds.bottom)
    if (combinedBottom - combinedTop <= availableHeight) {
      contentTop = combinedTop
      contentBottom = combinedBottom
    }
  }

  let scrollDelta = 0
  if (answerBounds.height > availableHeight || contentTop < visibleTop) {
    scrollDelta = contentTop - visibleTop
  } else if (contentBottom > visibleBottom) {
    scrollDelta = contentBottom - visibleBottom
  }
  if (!scrollDelta) return

  const focusBoard = answer.closest('.abc-focus')
  if (focusBoard) focusBoard.scrollTop += scrollDelta
  else window.scrollBy(0, scrollDelta)
}
function resetAndFocus() {
  resetTimer()
  timerToggle.value?.focus()
}
async function nextQuestion() {
  if (!canAdvanceQuestion.value) return
  questionIndex.value += 1
  resetTimer()
  await nextTick()
  heading.value?.focus({ preventScroll: true })
  heading.value?.closest('main')?.scrollTo(0, 0)
  window.scrollTo(0, 0)
}

defineExpose({ heading, resetTimer })
</script>

<template>
  <div class="ticket-layout" :class="{ 'ticket-layout--exit': isExit, 'ticket-layout--solo': !hasVisualization }">
    <div class="activity-copy ticket-copy">
      <p v-if="isRecall && currentQuestion.situation" id="ticket-situation" class="recall-situation"><ActivityText :text="currentQuestion.situation" :emphasis="currentQuestion.situationEmphasis ?? []" tone="ink" /></p>
      <p v-if="hasQuestionSequence" class="ticket-sequence" aria-live="polite" aria-atomic="true">Vraag {{ questionIndex + 1 }} van {{ questionCount }}</p>
      <h1 ref="heading" tabindex="-1" class="ticket-question" :aria-describedby="currentQuestion.situation ? 'ticket-situation' : undefined">
        <component :is="icon" class="activity-icon ticket-question-icon" aria-hidden="true" focusable="false" />
        <span><ActivityText :text="currentQuestion.prompt" :emphasis="currentQuestion.promptEmphasis ?? []" tone="ink" /></span>
      </h1>
      <p v-if="isExit && currentQuestion.situation" id="ticket-situation" class="exit-situation"><ActivityText :text="currentQuestion.situation" /></p>
      <p v-if="currentQuestion.cue" class="recall-cue">{{ currentQuestion.cue }}</p>
    </div>
    <GasVolumeComparison v-if="isGasVolume"
      :before-volume="visualization.beforeVolume"
      :after-volume="visualization.afterVolume"
      :warmer="visualization.warmer"
      :show-temperature-label="visualization.showTemperatureLabel !== false" />
    <FunctionFigure v-else-if="isLinearFunction"
      :a="visualization.a"
      :b="visualization.b"
      :domain="visualization.domain"
      :range="visualization.range"
      :show-details="!isExit" />
    <ol v-if="isExit" class="choices" role="list">
      <li v-for="(option, i) in card.options" :key="i">
        <button type="button" class="exit-option"
          :class="{ 'choice-correct': hasSelection && i === card.answerIndex, 'choice-incorrect': i === selectedOption && i !== card.answerIndex }"
          :aria-pressed="i === selectedOption" @click="selectedOption = i">
          <span class="choice-number">{{ i + 1 }}</span>
          <span class="choice-label"><MathText :text="option" /></span>
          <span class="choice-mark">
            <template v-if="hasSelection && i === card.answerIndex">
              <PhCheck weight="bold" aria-hidden="true" /><span class="sr-only">Juist</span>
            </template>
            <template v-else-if="i === selectedOption">
              <PhX weight="bold" aria-hidden="true" /><span class="sr-only">Onjuist</span>
            </template>
          </span>
        </button>
      </li>
    </ol>
    <p v-if="isExit" class="sr-only" role="status">{{ choiceFeedback }}</p>
  </div>

  <div v-if="isRecall" class="ticket-tools">
    <div ref="answerRegion" id="ticket-answer" aria-live="polite">
      <p v-if="revealed" class="feedback-answer"><strong>Antwoord</strong><MathText :text="currentQuestion.answer" /></p>
    </div>
    <div class="think-bar">
      <div class="think-clock">
        <span class="think-status" aria-live="polite">{{ timerStatus }}</span>
        <span class="think-digits" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span>
        <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: progress }"></div></div>
      </div>
      <div class="think-controls">
        <button ref="timerToggle" class="btn" :class="!timerStarted && !revealed ? 'btn-primary' : 'btn-ghost'" @click="toggleTimer">{{ running ? 'Pauzeer' : secondsLeft === 0 ? 'Opnieuw' : timerStarted ? 'Hervat' : 'Start denktijd' }}</button>
        <button v-if="timerStarted && (!hasQuestionSequence || secondsLeft > 0)" class="btn btn-ghost" @click="resetAndFocus">Reset</button>
        <button class="btn ticket-reveal" :class="!revealed && canRevealAnswer && timerStarted ? 'btn-primary' : 'btn-ghost'" :aria-expanded="revealed" aria-controls="ticket-answer" :disabled="!canRevealAnswer" @click="toggleReveal">{{ revealed ? 'Verberg antwoord' : 'Toon antwoord' }}</button>
        <button v-if="canAdvanceQuestion" class="btn btn-primary ticket-next-question" @click="nextQuestion">Volgende vraag</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* De vraag is de hoofdkop; het kleine bijschrift en de figuur geven context. */
.activity-sheet.ticket .ticket-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, .9fr);
  align-items: center;
  align-content: center;
  gap: clamp(16px, 2.2dvh, 28px) clamp(24px, 4.2vw, 64px);
  width: 100%;
  min-width: 0;
}
/* Zonder visualisatie krijgt het ticket de bruikbare volle breedte. */
.activity-sheet.ticket .ticket-layout--solo {
  grid-template-columns: minmax(0, 1fr);
}
.activity-sheet.ticket .ticket-layout--solo > .ticket-copy {
  max-width: none;
}
.activity-sheet.ticket .ticket-copy {
  --ticket-icon-size: clamp(28px, 3.2vw, 44px);
  --ticket-icon-gap: clamp(10px, 1.5vw, 20px);
  min-width: 0;
  max-width: 48rem;
}
.activity-sheet.ticket .ticket-question .ticket-question-icon {
  width: var(--ticket-icon-size);
  height: var(--ticket-icon-size);
  margin-block-start: .08em;
  color: inherit;
}
.activity-sheet.ticket .recall-situation {
  max-width: 54ch;
  margin: 0 0 clamp(8px, 1.5dvh, 18px);
  margin-inline-start: calc(var(--ticket-icon-size) + var(--ticket-icon-gap));
  color: var(--color-ink);
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 600;
  line-height: 1.4;
  text-wrap: pretty;
}
.activity-sheet.ticket .ticket-sequence {
  margin: 0 0 clamp(8px, 1dvh, 12px);
  margin-inline-start: calc(var(--ticket-icon-size) + var(--ticket-icon-gap));
  color: var(--color-ink-soft);
  font-size: clamp(18px, 1.35vw, 22px);
  font-weight: 700;
  line-height: 1.2;
}
.activity-sheet.ticket .ticket-question {
  display: grid;
  grid-template-columns: var(--ticket-icon-size) minmax(0, 1fr);
  align-items: start;
  column-gap: var(--ticket-icon-gap);
  max-width: 36ch;
  margin: 0;
  color: var(--color-ink);
  font-family: var(--abc-marker-font);
  font-size: clamp(34px, 2.8vw, 44px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.025em;
  text-wrap: balance;
}
.activity-sheet.ticket .exit-situation {
  margin: clamp(6px, 1dvh, 12px) 0 0;
  margin-inline-start: calc(var(--ticket-icon-size) + var(--ticket-icon-gap));
  color: var(--color-ink);
  font-size: clamp(18px, 1.55vw, 22px);
  line-height: 1.3;
}
.activity-sheet.ticket .recall-cue { margin-block-start: clamp(16px, 2dvh, 28px); color: var(--color-ink-soft) }
.activity-sheet.activity-exit .ticket-layout--exit {
  --ticket-correct-highlight: #baf23d;
  --ticket-incorrect-highlight: #ffc2c2;
  /* Extra hoogte van de grafiek hoort onder de lijst, niet tussen vraag en keuzes. */
  grid-template-areas: 'copy diagram' 'choices diagram' '. diagram';
  grid-template-rows: max-content max-content auto;
  align-items: start;
}
.activity-sheet.activity-exit .ticket-layout--exit > .ticket-copy { grid-area: copy }
.activity-sheet.activity-exit .ticket-layout--exit > .volume-comparison,
.activity-sheet.activity-exit .ticket-layout--exit > .function-figure { grid-area: diagram; align-self: center }
.activity-sheet.activity-exit .ticket-layout--exit > .choices { grid-area: choices; margin: 0 }
.activity-sheet.activity-exit .ticket-layout--exit.ticket-layout--solo {
  grid-template-areas: 'copy' 'choices';
  grid-template-rows: auto auto;
}
@media (min-width: 901px) {
  .activity-sheet.ticket .ticket-layout > .volume-comparison,
  .activity-sheet.ticket .ticket-layout > .function-figure { justify-self: center }
  .activity-sheet.ticket .ticket-layout > .volume-comparison {
    width: min(100%, clamp(22rem, 60dvh, 36rem));
  }
  .activity-sheet.ticket .ticket-layout > .function-figure {
    width: min(100%, clamp(18rem, 48dvh, 34rem));
  }
}
.activity-sheet.activity-exit .choices {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(8px, 1.3dvh, 16px);
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.activity-sheet.activity-exit .exit-option {
  position: relative;
  isolation: isolate;
  display: inline-grid;
  max-width: 100%;
  min-height: 56px;
  grid-template-columns: 1.75em minmax(0, max-content) 1.1em;
  align-items: center;
  gap: clamp(10px, 1vw, 16px);
  padding: 6px 8px 6px 0;
  border: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: clamp(23px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.25;
  text-align: start;
  cursor: pointer;
}
.activity-sheet.activity-exit .exit-option::before {
  position: absolute;
  inset: 5px 0;
  z-index: -1;
  border-radius: 2px;
  content: '';
  pointer-events: none;
}
.activity-sheet.activity-exit .exit-option.choice-correct::before {
  background: var(--ticket-correct-highlight);
}
.activity-sheet.activity-exit .exit-option.choice-incorrect::before {
  background: var(--ticket-incorrect-highlight);
}
.activity-sheet.activity-exit .exit-option:hover .choice-label {
  text-decoration: underline;
  text-underline-offset: .15em;
}
.activity-sheet.activity-exit .exit-option:focus-visible { outline-offset: 0 }
.activity-sheet.activity-exit .choice-number {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-size: 1.18em;
  font-weight: 700;
  text-align: center;
}
.activity-sheet.activity-exit .choice-mark {
  display: grid;
  place-items: center;
  width: 1.1em;
  height: 1.1em;
  color: var(--color-ink);
}

/* De instapbediening is één groep, los van de lesnavigatie. */
.activity-sheet.ticket .ticket-tools {
  min-width: 0;
  margin-block-start: clamp(12px, 2dvh, 24px);
}
.activity-sheet.ticket .think-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px clamp(12px, 2vw, 24px);
  min-width: 0;
  margin: 0;
}
.activity-sheet.ticket .think-clock {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 4px 12px;
  flex: 0 1 clamp(12.5rem, 19vw, 19rem);
  min-width: 0;
}
.activity-sheet.ticket .think-status {
  min-width: 0;
  color: var(--color-ink);
  font-size: clamp(18px, 1.55vw, 22px);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.activity-sheet.ticket .think-digits {
  font-size: clamp(46px, 4vw, 58px);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}
.activity-sheet.ticket .think-rail { grid-column: 1 / -1; height: 5px; background: rgb(32 61 52 / .18) }
.activity-sheet.ticket .think-fill { height: 100%; background: var(--color-digital) }
.activity-sheet.ticket .think-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.activity-sheet.ticket .feedback-answer {
  margin: 0 0 clamp(12px, 1.6dvh, 20px);
  padding: 0 0 0 14px;
  color: var(--color-ink);
  background: transparent;
  border-inline-start: 4px solid var(--color-digital);
  font-size: clamp(24px, 1.8vw, 28px);
  font-weight: 600;
  line-height: 1.3;
}
.activity-sheet.ticket .feedback-answer strong {
  margin-inline-end: .5em;
  color: var(--abc-marker);
  font-family: var(--abc-marker-font);
  font-size: 1.05em;
}
@media (max-width: 900px) {
  .activity-sheet.ticket .ticket-layout { grid-template-columns: minmax(0, 1fr); align-items: start; align-content: start }
  .activity-sheet.activity-exit .ticket-layout--exit {
    grid-template-areas: 'copy' 'diagram' 'choices';
    grid-template-rows: auto auto auto;
  }
  .activity-sheet.activity-exit .ticket-layout--exit.ticket-layout--solo {
    grid-template-areas: 'copy' 'choices';
    grid-template-rows: auto auto;
  }
  .activity-sheet.ticket .ticket-layout > .volume-comparison,
  .activity-sheet.ticket .ticket-layout > .function-figure { width: min(100%, 31rem); justify-self: center }
}
@media (max-width: 760px) {
  .activity-sheet.activity-exit .choices { gap: 12px }
}
</style>
