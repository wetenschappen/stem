<script setup>
import { computed, ref } from 'vue'
import MathText from '../guided/MathText.vue'
import { useThinkTimer } from '../composables/useThinkTimer.js'
import ActivityText from './ActivityText.vue'
import GasVolumeComparison from './GasVolumeComparison.vue'

const props = defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
  revealed: { type: Boolean, default: false },
})
const emit = defineEmits(['update:revealed'])

const heading = ref(null)
defineExpose({ heading, resetTimer: () => resetTimer() })

const duration = computed(() => props.card?.thinkSeconds ?? 40)
const {
  secondsLeft, running, started: timerStarted, status: timerStatus, clock, progress,
  toggle: toggleTimer, reset: resetTimer,
} = useThinkTimer(duration)
const timerToggle = ref(null)
const isRecall = computed(() => props.card.kind === 'recall')
const isExit = computed(() => props.card.kind === 'exit')
const hasVisualization = computed(() => props.card.visualization?.type === 'gas-volume')

function toggleReveal() { emit('update:revealed', !props.revealed) }
function resetAndFocus() {
  resetTimer()
  timerToggle.value?.focus()
}
</script>

<template>
  <div class="ticket-layout" :class="{ 'ticket-layout--exit': isExit, 'ticket-layout--solo': !hasVisualization }">
    <div class="activity-copy ticket-copy">
      <div v-if="card.situation" class="ticket-context">
        <component :is="icon" class="activity-icon situation-icon" aria-hidden="true" focusable="false" />
        <p id="ticket-situation" class="recall-situation"><ActivityText :text="card.situation" :emphasis="card.situationEmphasis ?? []" /></p>
      </div>
      <h1 ref="heading" tabindex="-1" class="ticket-question" :aria-describedby="card.situation ? 'ticket-situation' : undefined"><ActivityText :text="card.prompt" :emphasis="card.promptEmphasis ?? []" /></h1>
      <p v-if="card.cue" class="recall-cue">{{ card.cue }}</p>
    </div>
    <GasVolumeComparison v-if="hasVisualization"
      :before-volume="card.visualization.beforeVolume"
      :after-volume="card.visualization.afterVolume"
      :warmer="card.visualization.warmer" />
    <ol v-if="isExit" class="choices" role="list">
      <li v-for="(option, i) in card.options" :key="option" :class="{ 'choice-correct': revealed && i === card.answerIndex }">
        <b aria-hidden="true">{{ i + 1 }}</b>
        <div><MathText :text="option" /><strong v-if="revealed && i === card.answerIndex" class="choice-mark">Juist</strong></div>
      </li>
    </ol>
  </div>

  <div class="ticket-tools" :class="{ 'ticket-tools--timed': isRecall, 'ticket-tools--revealed': revealed }">
    <div v-if="isRecall" class="think-bar">
      <div class="think-clock">
        <span class="think-status" aria-live="polite">{{ timerStatus }}</span>
        <span class="think-digits" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span>
        <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: progress }"></div></div>
      </div>
      <div class="think-controls">
        <button ref="timerToggle" class="btn" :class="!timerStarted && !revealed ? 'btn-primary' : 'btn-ghost'" @click="toggleTimer">{{ running ? 'Pauzeer' : secondsLeft === 0 ? 'Opnieuw' : timerStarted ? 'Hervat' : 'Start denktijd' }}</button>
        <button v-if="timerStarted" class="btn btn-ghost" @click="resetAndFocus">Reset</button>
      </div>
    </div>
    <div class="ticket-answer-control">
      <button class="btn ticket-reveal" :class="!revealed && (isExit || timerStarted) ? 'btn-primary' : 'btn-ghost'" :aria-expanded="revealed" aria-controls="ticket-answer" @click="toggleReveal">{{ revealed ? 'Verberg antwoord' : 'Toon antwoord' }}</button>
    </div>
    <div id="ticket-answer" aria-live="polite">
      <p v-if="revealed" class="feedback-answer"><strong>Antwoord</strong><MathText :text="card.answer" /></p>
    </div>
  </div>
</template>

<style scoped>
/* Tickets volgen situatie → vraag → vergelijking → bediening. */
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
.activity-sheet.ticket .ticket-copy { min-width: 0; max-width: 48rem }
.activity-sheet.ticket .ticket-context {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(12px, 1.6vw, 20px);
}
.activity-sheet.ticket .ticket-context .activity-icon {
  width: clamp(36px, 3.2vw, 48px);
  height: clamp(36px, 3.2vw, 48px);
  margin-block-start: .16em;
}
.activity-sheet.ticket .recall-situation {
  grid-column: 2;
  max-width: 54ch;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 600;
  line-height: 1.4;
  text-wrap: pretty;
}
.activity-sheet.ticket .ticket-question {
  max-width: 29ch;
  margin: 0;
  color: var(--color-ink);
  font-family: inherit;
  font-size: clamp(34px, 3.2vw, 52px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.025em;
  text-wrap: balance;
}
.activity-sheet.ticket .ticket-context + .ticket-question { margin-block-start: clamp(12px, 1.5dvh, 18px) }
.activity-sheet.ticket .recall-cue { margin-block-start: clamp(16px, 2dvh, 28px); color: var(--color-ink-soft) }
.activity-sheet.activity-exit .ticket-layout--exit {
  grid-template-areas: 'copy diagram' 'choices diagram';
  grid-template-rows: auto auto;
  align-items: start;
}
.activity-sheet.activity-exit .ticket-layout--exit > .ticket-copy { grid-area: copy }
.activity-sheet.activity-exit .ticket-layout--exit > .volume-comparison { grid-area: diagram; align-self: center }
.activity-sheet.activity-exit .ticket-layout--exit > .choices { grid-area: choices; margin: 0 }
.activity-sheet.activity-exit .ticket-layout--exit.ticket-layout--solo {
  grid-template-areas: 'copy' 'choices';
  grid-template-rows: auto auto;
}
@media (min-width: 901px) {
  .activity-sheet.ticket .ticket-layout > .volume-comparison {
    width: min(100%, clamp(22rem, 60dvh, 36rem));
    justify-self: center;
  }
}
.activity-sheet.activity-exit .choices {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(10px, 1.6dvh, 18px);
  max-width: none;
  min-width: 0;
  margin: clamp(12px, 1.6dvh, 20px) 0 0;
  padding: 0;
  list-style: none;
}
.activity-sheet.activity-exit .choices li {
  display: grid;
  grid-template-columns: 1.8em minmax(0, 1fr);
  align-items: start;
  gap: clamp(10px, 1vw, 16px);
  padding: 4px 0;
  color: var(--color-ink);
  font-size: clamp(23px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.38;
}
.activity-sheet.activity-exit .choices b {
  color: var(--color-digital);
  font-family: var(--abc-marker-font);
  font-size: 1.18em;
  font-weight: 700;
  text-align: center;
}
.activity-sheet.activity-exit .choice-correct > div { font-weight: 700 }
.activity-sheet.activity-exit .choice-mark {
  display: inline-block;
  margin-inline-start: .5em;
  color: var(--color-digital);
  font-size: .82em;
  font-weight: 800;
}

/* Timer en antwoordactie staan naast elkaar; feedback gebruikt de volle breedte. */
.activity-sheet.ticket .ticket-tools {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 0;
  margin-block-start: clamp(12px, 2dvh, 24px);
}
.activity-sheet.ticket .ticket-tools--timed {
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: 'think action';
  align-items: start;
  column-gap: clamp(16px, 2vw, 32px);
}
.activity-sheet.ticket .ticket-tools--timed.ticket-tools--revealed {
  grid-template-areas: 'think action' 'feedback feedback';
  row-gap: clamp(12px, 1.6dvh, 20px);
}
.activity-sheet.ticket .think-bar {
  display: grid;
  grid-area: think;
  grid-template-columns: minmax(0, 19rem) auto;
  justify-content: start;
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
  width: min(100%, 19rem);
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
.activity-sheet.ticket .think-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px }
.activity-sheet.ticket .ticket-answer-control { min-width: 0 }
.activity-sheet.ticket .ticket-tools--timed .ticket-answer-control { grid-area: action }
.activity-sheet.ticket #ticket-answer {
  grid-column: 1;
  min-width: 0;
  width: 100%;
}
.activity-sheet.ticket .ticket-tools--timed.ticket-tools--revealed #ticket-answer { grid-area: feedback }
.activity-sheet.ticket .ticket-tools:not(.ticket-tools--revealed) > #ticket-answer { display: none }
.activity-sheet.ticket .ticket-tools--revealed:not(.ticket-tools--timed) { row-gap: clamp(12px, 1.6dvh, 20px) }
.activity-sheet.ticket .feedback-answer {
  margin: 0;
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
  .activity-sheet.ticket .ticket-layout > .volume-comparison { width: min(100%, 31rem); justify-self: center }
}
@media (max-width: 760px) {
  .activity-sheet.ticket .ticket-tools--timed {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'think' 'action';
    column-gap: 0;
  }
  .activity-sheet.ticket .ticket-tools--timed.ticket-tools--revealed { grid-template-areas: 'think' 'action' 'feedback' }
  .activity-sheet.ticket .think-bar { grid-template-columns: minmax(0, 1fr); align-items: start }
  .activity-sheet.ticket .think-controls { gap: 8px }
  .activity-sheet.activity-exit .choices { gap: 12px }
}
</style>
