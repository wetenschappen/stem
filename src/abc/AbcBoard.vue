<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import {
  PhArrowLeft, PhArrowRight, PhMonitor, PhNotePencil,
  PhProjectorScreen, PhTarget, PhTicket,
} from '@phosphor-icons/vue'
import PaperMarker from '../components/PaperMarker.vue'
import PresentationModal from '../components/modals/PresentationModal.vue'
import { enterBrowserFullscreen, exitBrowserFullscreen } from '../composables/useBrowserFullscreen.js'
import MathText from '../guided/MathText.vue'
import LessonGoals from './LessonGoals.vue'
import BoardHeader from './BoardHeader.vue'
import BoardToolbox from './BoardToolbox.vue'
import BoardDialogHeader from './BoardDialogHeader.vue'
import ThoughtBubbleIcon from './ThoughtBubbleIcon.vue'

const props = defineProps({ lesson: { type: Object, required: true } })
const captions = { digital: 'Digitaal', paper: 'Schrift / bundel', presentation: 'Presentatie' }
const types = {
  recall: { medium: 'digital', icon: ThoughtBubbleIcon, label: 'Wat weet je nog?' },
  presentation: { medium: 'presentation', icon: PhProjectorScreen },
  paper: { medium: 'paper', icon: PhNotePencil },
  guided: { medium: 'digital', icon: PhMonitor },
  exit: { medium: 'digital', icon: PhTicket },
  reflection: { medium: 'paper', icon: PhTarget },
}
const cardLabel = card => types[card.kind].label ?? card.title
const order = computed(() => props.lesson.phases.flatMap(phase => phase.cards))
const phaseRows = computed(() => 1 + Math.max(0, ...props.lesson.phases.map(phase => phase.cards.length)))
const stage = ref(null)
const active = computed(() => order.value.find(card => card.id === stage.value))
const isTicket = computed(() => ['recall', 'exit'].includes(active.value?.kind))
const phase = computed(() => props.lesson.phases.find(item => item.cards.includes(active.value)))
const index = computed(() => order.value.indexOf(active.value))
const next = computed(() => order.value[index.value + 1])
const pathUrl = computed(() => active.value?.kind === 'guided'
  ? new URL(import.meta.env.BASE_URL + active.value.path, window.location.origin).href
  : '')
const heading = ref(null)
const goalDialog = ref(null), toolbox = ref(null)
const presentationOpen = ref(false)
const revealed = ref(false), copied = ref('')
const secondsLeft = ref(0), running = ref(false)
const timerStarted = ref(false)
const timerToggle = ref(null)
const timerStatus = computed(() => {
  if (running.value) return 'Denktijd loopt'
  if (secondsLeft.value === 0) return 'Denktijd voorbij'
  return timerStarted.value ? 'Denktijd gepauzeerd' : 'Denktijd'
})
const duration = computed(() => active.value?.thinkSeconds ?? 40)
const clock = computed(() => `${Math.floor(secondsLeft.value / 60)}:${String(secondsLeft.value % 60).padStart(2, '0')}`)
let timer
const focusView = ref(false), fullscreen = ref(false)
function stopTimer() {
  clearInterval(timer)
  running.value = false
}
function resetTimer() {
  stopTimer()
  timerStarted.value = false
  secondsLeft.value = duration.value
}
function toggleTimer() {
  if (running.value) return stopTimer()
  if (secondsLeft.value === 0) resetTimer()
  const end = Date.now() + secondsLeft.value * 1000
  timerStarted.value = true
  running.value = true
  timer = setInterval(() => {
    secondsLeft.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    if (secondsLeft.value === 0) stopTimer()
  }, 100)
}
function openGoals() { goalDialog.value.showModal() }
async function go(card, openSlides = true) {
  if (card?.kind === 'reflection') {
    // Ook na het exitticket sluit het doelenvenster terug naar de kaart op het bord.
    if (active.value) await go(null)
    document.getElementById(`abc-card-${card.id}`)?.focus()
    openGoals()
    return
  }
  stage.value = card?.id ?? null
  resetTimer()
  revealed.value = false
  copied.value = ''
  if (card?.kind === 'presentation' && openSlides) presentationOpen.value = true
  await nextTick()
  window.scrollTo(0, 0)
  heading.value?.closest('main')?.scrollTo(0, 0)
  if (!presentationOpen.value) heading.value?.focus()
}
async function closePresentation() {
  presentationOpen.value = false
  await nextTick()
  heading.value?.focus()
}
async function copyPath() {
  const url = pathUrl.value
  try {
    await navigator.clipboard.writeText(url)
    if (url === pathUrl.value) copied.value = 'Leerlinglink gekopieerd.'
  } catch {
    if (url === pathUrl.value) copied.value = 'Kopiëren lukte niet. Kopieer het adres bij de link hierboven.'
  }
}
function syncFull() { fullscreen.value = Boolean(document.fullscreenElement) }
async function toggleFull() {
  if (fullscreen.value) await exitBrowserFullscreen()
  else if (focusView.value) focusView.value = false
  else {
    await enterBrowserFullscreen()
    focusView.value = !document.fullscreenElement
  }
}
function onEscape(event) {
  if (event.key === 'Escape' && !presentationOpen.value && !document.querySelector('dialog:modal')) focusView.value = false
}
onMounted(() => {
  document.addEventListener('fullscreenchange', syncFull)
  window.addEventListener('keydown', onEscape)
  syncFull()
})
onUnmounted(() => {
  stopTimer()
  document.removeEventListener('fullscreenchange', syncFull)
  window.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <main class="abc-board lesson-paper" :class="{ 'abc-focus': focusView, 'abc-overview': !active }" :inert="presentationOpen">
    <BoardHeader
      :subject="lesson.subject"
      :in-activity="Boolean(active)"
      :fullscreen="fullscreen || focusView"
      @overview="go(null)"
      @goals="openGoals"
      @toolbox="toolbox.open()"
      @fullscreen="toggleFull"
    />

    <section v-if="!active" class="surface agenda">
      <header class="agenda-heading">
        <h1 ref="heading" tabindex="-1">{{ lesson.title }}</h1>
        <PaperMarker />
      </header>
      <div class="phases" :style="{ '--phase-rows': phaseRows }">
        <section v-for="item in lesson.phases" :key="item.id" class="phase" :style="{ '--card-count': item.cards.length }">
          <div class="phasehead">
            <span class="phase-letter" aria-hidden="true">{{ item.id }}</span>
            <h2><span class="sr-only">{{ item.id + ' ' }}</span>{{ item.title }}</h2>
            <p class="phase-time"><span aria-hidden="true">± {{ item.time }}</span><span class="sr-only">Ongeveer {{ item.time }}</span></p>
          </div>
          <button v-for="card in item.cards" :key="card.id" :id="`abc-card-${card.id}`"
            :aria-haspopup="card.kind === 'reflection' ? 'dialog' : undefined" :class="['tile', `tile-${types[card.kind].medium}`]" @click="go(card)">
            <component :is="types[card.kind].icon" class="tile-symbol" aria-hidden="true" />
            <span class="tile-copy">
              <strong>{{ cardLabel(card) }}</strong>
              <span class="tile-foot">{{ captions[types[card.kind].medium] }}</span>
            </span>
          </button>
        </section>
      </div>
    </section>

    <section v-else :key="active.id" class="surface activity-sheet" :class="{ ticket: isTicket }">
      <div class="location"><b>{{ phase.id }}</b>{{ phase.title }}</div>
      <h1 ref="heading" tabindex="-1">{{ active.title }}</h1>
      <PaperMarker />

      <div v-if="isTicket" class="activity-copy recall-card">
        <div :class="{ 'activity-with-icon': active.situation }">
          <component v-if="active.situation" :is="types[active.kind].icon" class="activity-icon situation-icon" aria-hidden="true" focusable="false" />
          <p v-if="active.situation" class="recall-situation"><MathText :text="active.situation" /></p>
          <p class="recall-prompt"><MathText :text="active.prompt" /></p>
        </div>
        <p v-if="active.cue" class="recall-cue">{{ active.cue }}</p>

        <div v-if="active.kind === 'recall'" class="think-bar">
          <div class="think-clock">
            <span class="think-status" aria-live="polite">{{ timerStatus }}</span>
            <span class="think-digits" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span>
            <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: `${secondsLeft / duration * 100}%` }"></div></div>
          </div>
          <div class="think-controls">
            <button ref="timerToggle" class="btn" :class="!timerStarted && !revealed ? 'btn-primary' : 'btn-ghost'" @click="toggleTimer">{{ running ? 'Pauzeer' : secondsLeft === 0 ? 'Opnieuw' : timerStarted ? 'Hervat' : 'Start denktijd' }}</button>
            <button v-if="timerStarted" class="btn btn-ghost" @click="resetTimer(); timerToggle.focus()">Reset</button>
          </div>
        </div>
        <ol v-else class="choices" role="list">
          <li v-for="(option, i) in active.options" :key="option" :class="{ 'choice-correct': revealed && i === active.answerIndex }">
            <b aria-hidden="true">{{ i + 1 }}</b>
            <div><MathText :text="option" /><strong v-if="revealed && i === active.answerIndex" class="choice-mark">Juist</strong></div>
          </li>
        </ol>
        <button class="btn ticket-reveal" :class="!revealed && (active.kind === 'exit' || timerStarted) ? 'btn-primary' : 'btn-ghost'" :aria-expanded="revealed" aria-controls="ticket-answer" @click="revealed = !revealed">{{ revealed ? 'Verberg antwoord' : 'Toon antwoord' }}</button>
        <div id="ticket-answer" aria-live="polite">
          <p v-if="revealed" class="feedback-answer"><strong>Antwoord</strong><MathText :text="active.answer" /></p>
        </div>
      </div>
      <button v-else-if="active.kind === 'presentation'" type="button" class="btn btn-primary" @click="presentationOpen = true">Open presentatie</button>
      <div v-else-if="active.kind === 'paper'" class="activity-copy activity-with-icon">
        <component :is="types.paper.icon" class="activity-icon activity-icon-paper" aria-hidden="true" focusable="false" />
        <ol class="tasks">
          <li v-for="instruction in active.instructions" :key="instruction"><MathText :text="instruction" /></li>
        </ol>
      </div>
      <div v-else-if="active.kind === 'guided'" class="activity-copy">
        <div class="activity-with-icon">
          <component :is="types.guided.icon" class="activity-icon" aria-hidden="true" focusable="false" />
          <p class="path-prompt">{{ active.prompt }}</p>
        </div>
        <div class="actions">
          <a class="btn btn-primary" :href="pathUrl" target="_blank" rel="noopener noreferrer">Open leerpad (nieuw tabblad)</a>
          <button class="btn btn-ghost" @click="copyPath">Kopieer leerlinglink</button>
        </div>
        <p class="path-address">{{ pathUrl }}</p>
        <p role="status">{{ copied }}</p>
      </div>

      <nav class="stepnav" aria-label="Lesbediening">
        <button v-if="index > 0" class="btn btn-ghost" @click="go(order[index - 1], false)"><PhArrowLeft aria-hidden="true" /> Terug</button>
        <button class="btn" :class="(isTicket && !revealed) || active.kind === 'guided' ? 'btn-ghost' : 'btn-primary'" @click="go(next)">{{ next ? cardLabel(next) : 'Naar overzicht' }} <PhArrowRight aria-hidden="true" /></button>
      </nav>
    </section>

    <dialog ref="goalDialog" class="teacher-dialog board-dialog board-goals-dialog lesson-paper" aria-labelledby="goals-title" @keydown.stop @keydown.esc.prevent="goalDialog.close()">
      <BoardDialogHeader title="Onze lesdoelen" title-id="goals-title" :icon="types.reflection.icon"
        close-label="Sluit doelen" @close="goalDialog.close()" />
      <LessonGoals :objectives="lesson.objectives" />
    </dialog>
    <BoardToolbox ref="toolbox" :tools="lesson.tools" />
  </main>
  <PresentationModal :is-open="presentationOpen" :slides="active?.slides ?? []" @close="closePresentation" />
</template>

<style scoped src="./board.css"></style>
