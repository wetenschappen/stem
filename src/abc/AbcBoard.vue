<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import {
  PhArrowLeft, PhArrowRight, PhChalkboard, PhDeviceMobile, PhNotePencil,
  PhQuestion, PhTarget, PhTicket,
} from '@phosphor-icons/vue'
import PresentationModal from '../components/modals/PresentationModal.vue'
import { enterBrowserFullscreen, exitBrowserFullscreen } from '../composables/useBrowserFullscreen.js'
import MathText from '../guided/MathText.vue'
import LessonGoals from './LessonGoals.vue'
import BoardHeader from './BoardHeader.vue'
import BoardToolbox from './BoardToolbox.vue'

const props = defineProps({ lesson: { type: Object, required: true } })
const captions = { digital: 'Digitaal', paper: 'Schrift / bundel', presentation: 'Presentatie' }
const types = {
  recall: { medium: 'digital', icon: PhQuestion },
  presentation: { medium: 'presentation', icon: PhChalkboard },
  paper: { medium: 'paper', icon: PhNotePencil },
  guided: { medium: 'digital', icon: PhDeviceMobile },
  exit: { medium: 'digital', icon: PhTicket },
  reflection: { medium: 'paper', icon: PhTarget },
}
const order = computed(() => props.lesson.phases.flatMap(phase => phase.cards))
const phaseRows = computed(() => 1 + Math.max(0, ...props.lesson.phases.map(phase => phase.cards.length)))
const stage = ref(null)
const active = computed(() => order.value.find(card => card.id === stage.value))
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
  secondsLeft.value = duration.value
}
function toggleTimer() {
  if (running.value) return stopTimer()
  if (secondsLeft.value === 0) resetTimer()
  const end = Date.now() + secondsLeft.value * 1000
  running.value = true
  timer = setInterval(() => {
    secondsLeft.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    if (secondsLeft.value === 0) stopTimer()
  }, 100)
}
async function go(card, openSlides = true) {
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
  <main class="abc-board" :class="{ 'abc-focus': focusView, 'abc-overview': !active }" :inert="presentationOpen">
    <BoardHeader
      :subject="lesson.subject"
      :in-activity="Boolean(active)"
      :fullscreen="fullscreen || focusView"
      @overview="go(null)"
      @goals="goalDialog.showModal()"
      @toolbox="toolbox.open()"
      @fullscreen="toggleFull"
    />

    <section v-if="!active" class="surface agenda">
      <header class="agenda-heading">
        <h1 ref="heading" tabindex="-1">{{ lesson.title }}</h1>
        <svg class="marker-rule" viewBox="0 0 112 10" aria-hidden="true" focusable="false">
          <path d="M2 5.3C29 3.2 71 3.8 108 1.5l2 5.2C75 7 28 8.6 1 8.5Z" fill="currentColor" />
        </svg>
      </header>
      <div class="phases" :style="{ '--phase-rows': phaseRows }">
        <section v-for="item in lesson.phases" :key="item.id" class="phase" :style="{ '--card-count': item.cards.length }">
          <div class="phasehead">
            <span class="phase-letter" aria-hidden="true">{{ item.id }}</span>
            <h2><span class="sr-only">{{ item.id + ' ' }}</span>{{ item.title }}</h2>
            <p class="phase-time"><span aria-hidden="true">± {{ item.time }}</span><span class="sr-only">Ongeveer {{ item.time }}</span></p>
          </div>
          <button v-for="card in item.cards" :key="card.id" :class="['tile', `tile-${types[card.kind].medium}`]" @click="go(card)">
            <component :is="types[card.kind].icon" class="tile-symbol" aria-hidden="true" />
            <span class="tile-copy">
              <strong>{{ card.title }}</strong>
              <span class="tile-foot">{{ captions[types[card.kind].medium] }}</span>
            </span>
          </button>
        </section>
      </div>
    </section>

    <section v-else :key="active.id" class="surface">
      <div :class="['location', `location-${types[active.kind].medium}`]"><b>{{ phase.id }}</b>{{ phase.title }}<span>{{ captions[types[active.kind].medium] }}</span></div>
      <h1 ref="heading" tabindex="-1">{{ active.title }}</h1>

      <template v-if="active.kind === 'recall' || active.kind === 'exit'">
        <div class="recall-card">
          <p class="recall-prompt"><MathText :text="active.prompt" /></p>
          <p v-if="active.cue" class="recall-cue">{{ active.cue }}</p>
        </div>
        <div v-if="active.kind === 'recall'" class="think-bar" :class="{ 'is-running': running }">
          <div class="think-timer">
            <div class="think-clock"><span class="think-digits" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span><span class="think-status" aria-live="polite">{{ running ? 'Denktijd loopt' : secondsLeft === 0 ? 'Denktijd voorbij' : 'Denktijd' }}</span></div>
            <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: `${secondsLeft / duration * 100}%` }"></div></div>
            <div class="think-controls">
              <button class="btn btn-primary" @click="toggleTimer">{{ running ? 'Pauzeer' : secondsLeft === 0 ? 'Opnieuw' : secondsLeft < duration ? 'Hervat' : 'Start denktijd' }}</button>
              <button v-if="running || secondsLeft < duration" class="btn btn-ghost" @click="resetTimer">Reset</button>
            </div>
          </div>
        </div>
        <ol v-else class="choices">
          <li v-for="(option, i) in active.options" :key="option" :class="{ 'choice-correct': revealed && i === active.answerIndex }">
            <b>{{ i + 1 }}</b><MathText :text="option" /><span v-if="revealed && i === active.answerIndex" class="choice-mark">Juist</span>
          </li>
        </ol>
        <div class="actions">
          <button class="btn btn-ghost" :aria-expanded="revealed" @click="revealed = !revealed">{{ revealed ? 'Verberg antwoord' : 'Toon antwoord' }}</button>
        </div>
        <div aria-live="polite">
          <div v-if="revealed" class="feedback feedback-answer"><MathText :text="active.answer" /></div>
        </div>
      </template>
      <button v-else-if="active.kind === 'presentation'" type="button" class="btn btn-primary" @click="presentationOpen = true">Open presentatie</button>
      <ol v-else-if="active.kind === 'paper'" class="tasks">
        <li v-for="instruction in active.instructions" :key="instruction"><MathText :text="instruction" /></li>
      </ol>
      <template v-else-if="active.kind === 'guided'">
        <p class="lead">{{ active.prompt }}</p>
        <div class="actions">
          <a class="btn btn-primary" :href="pathUrl" target="_blank" rel="noopener noreferrer">Open leerpad (nieuw tabblad)</a>
          <button class="btn btn-ghost" @click="copyPath">Kopieer leerlinglink</button>
        </div>
        <p class="path-address">{{ pathUrl }}</p>
        <p role="status">{{ copied }}</p>
      </template>
      <template v-else-if="active.kind === 'reflection'">
        <p class="lead">{{ active.prompt }}</p>
        <LessonGoals :objectives="lesson.objectives" />
        <p class="thumb-strip"><strong>Duim omhoog:</strong> lukt zelfstandig <strong>Opzij:</strong> lukt met hulp <strong>Omlaag:</strong> nog oefenen</p>
      </template>

      <nav class="stepnav" aria-label="Lesbediening">
        <button class="btn btn-ghost" @click="go(order[index - 1], false)"><PhArrowLeft aria-hidden="true" /> Terug</button>
        <button class="btn btn-primary" @click="go(next)">{{ next?.title ?? 'Naar overzicht' }} <PhArrowRight aria-hidden="true" /></button>
      </nav>
    </section>

    <dialog ref="goalDialog" class="board-goals-dialog" aria-labelledby="goals-title" @keydown.stop @keydown.esc.prevent="goalDialog.close()">
      <div class="dialoghead"><h2 id="goals-title">Onze lesdoelen</h2><button class="btn btn-ghost" autofocus @click="goalDialog.close()">Sluit doelen</button></div>
      <LessonGoals :objectives="lesson.objectives" />
    </dialog>
    <BoardToolbox ref="toolbox" :tools="lesson.tools" />
  </main>
  <PresentationModal :is-open="presentationOpen" :slides="active?.slides ?? []" @close="closePresentation" />
</template>

<style scoped src="./board.css"></style>
