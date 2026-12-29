<script setup>
import { computed, nextTick, ref } from 'vue'
import { PhArrowLeft, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { useThinkTimer } from '../composables/useThinkTimer.js'
import ActivityText from './ActivityText.vue'
import GasVolumeComparison from './GasVolumeComparison.vue'
import FunctionFigure from '../labs/FunctionFigure.vue'
import DotPlot from '../labs/DotPlot.vue'
import TriangleFigure from '../labs/TriangleFigure.vue'
import EquationFigure from '../labs/EquationFigure.vue'
import NumberLineFigure from '../labs/NumberLineFigure.vue'
import QuadraticFigure from '../labs/QuadraticFigure.vue'
import LinearSystemFigure from '../labs/LinearSystemFigure.vue'
import ArithmeticFigure from '../labs/ArithmeticFigure.vue'
import AngleFigure from '../labs/AngleFigure.vue'
import HistogramFigure from '../labs/HistogramFigure.vue'

const props = defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
  revealed: { type: Boolean, default: false },
})
const emit = defineEmits(['update:revealed'])

const heading = ref(null)
const questionIndex = ref(0)
const selectedOption = ref(null)
const revealedQuestions = ref(new Set())
const skippedQuestions = ref(new Set())
const isRecall = computed(() => props.card.kind === 'recall')
const isExit = computed(() => props.card.kind === 'exit')
const questions = computed(() => isRecall.value && Array.isArray(props.card.questions) ? props.card.questions : null)
const hasQuestionSequence = computed(() => Boolean(questions.value?.length))
const questionCount = computed(() => questions.value?.length ?? 1)
const currentQuestion = computed(() => {
  if (!questions.value?.length) return props.card
  return questions.value[Math.min(questionIndex.value, questions.value.length - 1)]
})
const questionKey = computed(() => currentQuestion.value.id ?? questionIndex.value)
const currentQuestionRevealed = computed(() => hasQuestionSequence.value
  ? revealedQuestions.value.has(questionKey.value)
  : props.revealed)
const visualization = computed(() => currentQuestion.value.visualization)
const duration = computed(() => props.card?.thinkSeconds ?? 40)
const {
  secondsLeft, running, started: timerStarted, status: timerStatus, clock, progress,
  toggle: toggleThinkTimer, reset: clearTimer, complete: completeThinkTimer, skip: skipThinkTimer,
} = useThinkTimer(duration)
const isGasVolume = computed(() => visualization.value?.type === 'gas-volume')
const isLinearFunction = computed(() => visualization.value?.type === 'linear-function')
const isDotPlot = computed(() => visualization.value?.type === 'dot-plot')
const isTriangle = computed(() => visualization.value?.type === 'triangle-figure')
const isEquation = computed(() => visualization.value?.type === 'equation-figure')
const isNumberLine = computed(() => visualization.value?.type === 'number-line')
const isQuadratic = computed(() => visualization.value?.type === 'quadratic-function')
const isLinearSystem = computed(() => visualization.value?.type === 'linear-system')
const isArithmetic = computed(() => visualization.value?.type === 'arithmetic')
const isAngle = computed(() => visualization.value?.type === 'angle-figure')
const isHistogram = computed(() => visualization.value?.type === 'histogram')
const hasVisualization = computed(() => isGasVolume.value || isLinearFunction.value || isDotPlot.value || isTriangle.value || isEquation.value || isNumberLine.value || isQuadratic.value || isLinearSystem.value || isArithmetic.value || isAngle.value || isHistogram.value)
const compactFigures = new Set(['dot-plot', 'triangle-figure', 'equation-figure', 'number-line', 'quadratic-function', 'linear-system', 'arithmetic', 'angle-figure', 'histogram'])
const isCompactTicket = computed(() => compactFigures.has(visualization.value?.type)
  || questions.value?.some(question => compactFigures.has(question.visualization?.type)))
const timerActionLabel = computed(() => secondsLeft.value === 0
  ? timerStatus.value
  : running.value ? 'Pauzeer denktijd' : timerStarted.value ? 'Hervat denktijd' : 'Start denktijd')
const hasNextQuestion = computed(() => hasQuestionSequence.value && questionIndex.value < questionCount.value - 1)
const hasPreviousQuestion = computed(() => hasQuestionSequence.value && questionIndex.value > 0)
const canAdvanceQuestion = computed(() => hasNextQuestion.value && currentQuestionRevealed.value)
const hasSelection = computed(() => selectedOption.value !== null)
const choiceFeedback = computed(() => {
  if (!hasSelection.value) return ''
  const correct = props.card.answerIndex + 1
  if (selectedOption.value === props.card.answerIndex) return `Keuze ${correct} is juist.`
  return `Keuze ${selectedOption.value + 1} is onjuist. Keuze ${correct} is juist.`
})

function resetTimer() {
  clearTimer()
  if (!hasQuestionSequence.value) {
    if (props.revealed) emit('update:revealed', false)
    return
  }
  const key = questionKey.value
  revealedQuestions.value.delete(key)
  skippedQuestions.value.delete(key)
  if (props.revealed) emit('update:revealed', false)
}
function toggleTimer() {
  if (secondsLeft.value === 0) return
  toggleThinkTimer()
}
function toggleReveal() {
  const key = questionKey.value
  if (currentQuestionRevealed.value) {
    if (hasQuestionSequence.value) revealedQuestions.value.delete(key)
    emit('update:revealed', false)
    return
  }
  if (secondsLeft.value > 0) {
    skipThinkTimer()
    if (hasQuestionSequence.value) skippedQuestions.value.add(key)
  }
  if (hasQuestionSequence.value) revealedQuestions.value.add(key)

  emit('update:revealed', true)
}
async function showQuestion(index) {
  questionIndex.value = index
  clearTimer()
  const key = questionKey.value
  const wasRevealed = revealedQuestions.value.has(key)
  if (wasRevealed) {
    if (skippedQuestions.value.has(key)) skipThinkTimer()
    else completeThinkTimer()
  }
  emit('update:revealed', wasRevealed)
  await nextTick()
  heading.value?.focus({ preventScroll: true })
  heading.value?.closest('main')?.scrollTo(0, 0)
  window.scrollTo(0, 0)
}
async function nextQuestion() {
  if (!canAdvanceQuestion.value) return
  await showQuestion(questionIndex.value + 1)
}
async function previousQuestion() {
  if (!hasPreviousQuestion.value) return
  await showQuestion(questionIndex.value - 1)
}

defineExpose({ heading, resetTimer })
</script>

<template>
  <div class="ticket-layout" :class="{ 'ticket-layout--exit': isExit, 'ticket-layout--solo': !hasVisualization, 'ticket-layout--compact': isCompactTicket }">
    <div class="activity-copy ticket-copy">
      <p v-if="isRecall && currentQuestion.situation" id="ticket-situation" class="recall-situation"><ActivityText :text="currentQuestion.situation" :emphasis="currentQuestion.situationEmphasis ?? []" tone="ink" /></p>
      <p v-if="hasQuestionSequence" class="ticket-sequence" aria-live="polite" aria-atomic="true">Vraag {{ questionIndex + 1 }} van {{ questionCount }}</p>
      <h1 ref="heading" tabindex="-1" class="ticket-question"
        :aria-labelledby="isRecall ? 'ticket-question-text' : undefined"
        :aria-describedby="currentQuestion.situation ? 'ticket-situation' : undefined">
        <button v-if="isRecall" type="button" class="ticket-reveal ticket-question-toggle"
          :aria-label="currentQuestionRevealed ? 'Verberg antwoord' : 'Toon antwoord'"
          :title="currentQuestionRevealed ? 'Verberg antwoord' : 'Toon antwoord'"
          :aria-expanded="currentQuestionRevealed" aria-controls="ticket-answer" @click="toggleReveal">
          <component :is="icon" class="activity-icon ticket-question-icon" aria-hidden="true" focusable="false" />
        </button>
        <component v-else :is="icon" class="activity-icon ticket-question-icon" aria-hidden="true" focusable="false" />
        <span id="ticket-question-text"><ActivityText :text="currentQuestion.prompt" :emphasis="currentQuestion.promptEmphasis ?? []" tone="ink" /></span>
      </h1>
      <p v-if="isExit && currentQuestion.situation" id="ticket-situation" class="exit-situation"><ActivityText :text="currentQuestion.situation" /></p>
      <p v-if="currentQuestion.cue" class="recall-cue">{{ currentQuestion.cue }}</p>
    </div>
    <GasVolumeComparison v-if="isGasVolume" class="ticket-figure"
      :before-volume="visualization.beforeVolume"
      :after-volume="visualization.afterVolume"
      :warmer="visualization.warmer"
      :show-temperature-label="visualization.showTemperatureLabel !== false" />
    <FunctionFigure v-else-if="isLinearFunction" class="ticket-figure"
      :a="visualization.a"
      :b="visualization.b"
      :domain="visualization.domain"
      :range="visualization.range"
      :show-details="!isExit" />
    <DotPlot v-else-if="isDotPlot" class="ticket-figure"
      :values="visualization.values" :domain="visualization.domain" :axis-label="visualization.axisLabel" />
    <TriangleFigure v-else-if="isTriangle" class="ticket-figure" :grid="visualization.grid" :points="visualization.points"
      :rule="visualization.rule" :description="visualization.description"
      :show-image="visualization.showImage !== false" :show-guide="visualization.showGuide === true" />
    <EquationFigure v-else-if="isEquation" class="ticket-figure" :equation="visualization.equation" />
    <NumberLineFigure v-else-if="isNumberLine" class="ticket-figure" :domain="visualization.domain"
      :divisions="visualization.divisions" :marks="visualization.marks" :interval="visualization.interval"
      :description="visualization.description" />
    <QuadraticFigure v-else-if="isQuadratic" class="ticket-figure" :a="visualization.a" :p="visualization.p" :q="visualization.q"
      :domain="visualization.domain" :range="visualization.range" :reference="visualization.reference" :description="visualization.description" />
    <LinearSystemFigure v-else-if="isLinearSystem" class="ticket-figure" :first="visualization.first" :second="visualization.second"
      :domain="visualization.domain" :range="visualization.range" :description="visualization.description" :show-solution-details="false" />
    <ArithmeticFigure v-else-if="isArithmetic" class="ticket-figure" :expression="visualization.expression" />
    <AngleFigure v-else-if="isAngle" class="ticket-figure" :rays="visualization.rays" :arcs="visualization.arcs"
      :ray-labels="visualization.rayLabels ?? []" :description="visualization.description" />
    <HistogramFigure v-else-if="isHistogram" class="ticket-figure" :classes="visualization.classes"
      :frequencies="visualization.frequencies" :x-label="visualization.xLabel ?? ''"
      :y-label="visualization.yLabel ?? 'frequentie'" :description="visualization.description"
      :show-values="visualization.showValues !== false" :show-classes="visualization.showClasses !== false"
      :show-polygon="visualization.showPolygon === true" />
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
    <div id="ticket-answer" aria-live="polite">
      <p v-if="currentQuestionRevealed" class="feedback-answer"><strong>Antwoord</strong><MathText :text="currentQuestion.answer" /></p>
    </div>
    <div class="think-bar">
      <button v-if="hasPreviousQuestion" type="button" class="btn btn-ghost ticket-previous-question"
        aria-label="Vorige vraag" @click="previousQuestion"><PhArrowLeft aria-hidden="true" /></button>
      <div class="think-clock">
        <button type="button" class="think-status" title="Denktijd opnieuw starten" @click="resetTimer"><span aria-live="polite">{{ timerStatus }}</span></button>
        <button type="button" class="think-digits" :aria-label="timerActionLabel"
          :disabled="secondsLeft === 0" @click="toggleTimer"><span aria-hidden="true">{{ clock }}</span></button>
        <span class="sr-only" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span>
        <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: progress }"></div></div>
      </div>
      <div v-if="canAdvanceQuestion" class="think-controls">
        <button type="button" class="btn btn-primary ticket-next-question"
          aria-label="Volgende vraag" @click="nextQuestion"><PhArrowRight aria-hidden="true" /></button>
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
  --ticket-icon-column: var(--ticket-icon-size);
  min-width: 0;
  max-width: 48rem;
}
.activity-sheet.activity-recall .ticket-copy {
  --ticket-icon-column: max(var(--ticket-icon-size), 44px);
}
.activity-sheet.ticket .ticket-question .ticket-question-icon {
  width: var(--ticket-icon-size);
  height: var(--ticket-icon-size);
  margin-block-start: .08em;
  color: inherit;
}
.activity-sheet.activity-recall .ticket-question-toggle {
  display: inline-flex;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
  min-width: 44px;
  min-height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
.activity-sheet.activity-recall .ticket-question-toggle:hover .ticket-question-icon {
  color: var(--color-digital);
}
.activity-sheet.ticket .recall-situation {
  max-width: 54ch;
  margin: 0 0 clamp(8px, 1.5dvh, 18px);
  margin-inline-start: calc(var(--ticket-icon-column) + var(--ticket-icon-gap));
  color: var(--color-ink);
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 600;
  line-height: 1.4;
  text-wrap: pretty;
}
.activity-sheet.ticket .ticket-sequence {
  margin: 0 0 clamp(8px, 1dvh, 12px);
  margin-inline-start: calc(var(--ticket-icon-column) + var(--ticket-icon-gap));
  color: var(--color-ink-soft);
  font-size: clamp(18px, 1.35vw, 22px);
  font-weight: 700;
  line-height: 1.2;
}
.activity-sheet.ticket .ticket-question {
  display: grid;
  grid-template-columns: var(--ticket-icon-column) minmax(0, 1fr);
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
.activity-sheet.activity-exit .ticket-layout--exit > .ticket-figure { grid-area: diagram; align-self: center }
.activity-sheet.activity-exit .ticket-layout--exit > .choices { grid-area: choices; margin: 0 }
.activity-sheet.activity-exit .ticket-layout--exit.ticket-layout--solo {
  grid-template-areas: 'copy' 'choices';
  grid-template-rows: auto auto;
}
.activity-sheet.ticket .ticket-layout > .ticket-figure { justify-self: center }
.activity-sheet.ticket .ticket-layout > .volume-comparison {
  width: min(100%, clamp(22rem, 60dvh, 36rem));
}
.activity-sheet.ticket .ticket-layout > .function-figure {
  width: min(100%, clamp(18rem, 48dvh, 34rem));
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
  display: inline-flex;
  align-items: center;
  justify-self: start;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: clamp(18px, 1.55vw, 22px);
  font-weight: 600;
  line-height: 1.2;
  text-align: start;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.activity-sheet.ticket .think-status:hover {
  text-decoration: underline;
  text-underline-offset: .15em;
}
.activity-sheet.ticket .ticket-previous-question,
.activity-sheet.ticket .ticket-next-question {
  padding-inline: 14px;
}
.activity-sheet.ticket .ticket-previous-question svg,
.activity-sheet.ticket .ticket-next-question svg {
  width: 1.2em;
  height: 1.2em;
  flex-shrink: 0;
}
.activity-sheet.ticket .think-digits {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  color: inherit;
  background: transparent;
  font: inherit;
  font-size: clamp(46px, 4vw, 58px);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.activity-sheet.ticket .think-digits:enabled:hover {
  text-decoration: underline;
  text-decoration-thickness: .06em;
  text-underline-offset: .08em;
}
.activity-sheet.ticket .think-digits:disabled { cursor: default }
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
/* Houd de parabool tot op een kort scherm leesbaar, naast de compacte vraag. */
.activity-sheet.ticket .ticket-layout > .quadratic-figure { max-height: min(52dvh, 29rem); }
/* Het stelsel toont twee rechten, hun legende en het snijpunt. */
.activity-sheet.ticket .ticket-layout > .linear-system-figure { max-height: min(56dvh, 31rem); }
/* Een rekenuitdrukking in het ticket blijft compact naast de vraag. */
.activity-sheet.ticket .ticket-layout > .arithmetic-figure { max-width: min(100%, 34rem); }
/* Een hoekfiguur past volledig naast de vraag of de keuzes. */
.activity-sheet.ticket .ticket-layout > .angle-figure { width: min(100%, clamp(15rem, 42dvh, 28rem)); }
/* Een histogram blijft breed genoeg om alle staven en klassen te tonen. */
.activity-sheet.ticket .ticket-layout > .histogram-figure { width: min(100%, clamp(18rem, 50dvh, 36rem)); }
/* Compacte figuren houden vraag, beeld en keuzes dicht bij elkaar. */
.activity-sheet.ticket .ticket-layout--compact + .ticket-tools .think-clock {
  flex-basis: clamp(15rem, 24vw, 19rem);
}
</style>
