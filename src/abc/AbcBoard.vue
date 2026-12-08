<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import {
  PhArrowLeft, PhArrowRight, PhChalkboard, PhClock, PhCornersOut, PhDeviceMobile, PhNotePencil,
  PhQuestion, PhSlidersHorizontal, PhSquaresFour, PhTarget, PhTicket, PhUserSwitch,
} from '@phosphor-icons/vue'
import PresentationModal from '../components/modals/PresentationModal.vue'
import { enterBrowserFullscreen, exitBrowserFullscreen } from '../composables/useBrowserFullscreen.js'
import MathText from '../guided/MathText.vue'
import LessonGoals from './LessonGoals.vue'
import { cleanNames, createNamePicker, NAMES_KEY } from './names.js'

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
const goalDialog = ref(null), prepDialog = ref(null), drawDialog = ref(null)
const presentationOpen = ref(false)
const revealed = ref(false), copied = ref(''), speaker = ref('')
const secondsLeft = ref(0), running = ref(false)
const duration = computed(() => active.value?.thinkSeconds ?? 40)
const clock = computed(() => `${Math.floor(secondsLeft.value / 60)}:${String(secondsLeft.value % 60).padStart(2, '0')}`)
let timer
const focusView = ref(false), fullscreen = ref(false)
const namesInput = ref(''), drawnName = ref(''), storageNotice = ref(false)
let names = []
try { names = cleanNames(localStorage.getItem(NAMES_KEY) ?? '') } catch { /* De naamkiezer kan ook zonder opslag. */ }
let drawName = createNamePicker(names)

function stopTimer() {
  clearInterval(timer)
  running.value = false
}
function resetTimer() {
  stopTimer()
  secondsLeft.value = duration.value
  speaker.value = ''
}
function pickSpeaker() {
  speaker.value = drawName() || 'Kies zelf een leerling.'
}
function pickNow() {
  stopTimer()
  secondsLeft.value = 0
  pickSpeaker()
}
function toggleTimer() {
  if (running.value) return stopTimer()
  if (secondsLeft.value === 0) resetTimer()
  const end = Date.now() + secondsLeft.value * 1000
  running.value = true
  timer = setInterval(() => {
    secondsLeft.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    if (secondsLeft.value === 0) pickNow()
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
function openPreparation() {
  if (drawDialog.value.open) drawDialog.value.close()
  namesInput.value = names.join('\n')
  storageNotice.value = false
  prepDialog.value.showModal()
}
function saveNames() {
  names = cleanNames(namesInput.value)
  drawName = createNamePicker(names)
  speaker.value = ''
  try {
    if (names.length) localStorage.setItem(NAMES_KEY, names.join('\n'))
    else localStorage.removeItem(NAMES_KEY)
    prepDialog.value.close()
  } catch { storageNotice.value = true }
}
function openDraw() {
  drawnName.value = drawName()
  drawDialog.value.showModal()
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
  if (event.key === 'Escape' && !presentationOpen.value && ![goalDialog, prepDialog, drawDialog].some(el => el.value?.open)) focusView.value = false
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
    <header class="toolbar">
      <div class="toolbar-inner">
        <div class="board-nav">
          <span class="board-wordmark">STEM</span>
          <span v-if="!active" class="board-location">Lesbord</span>
          <button v-else class="btn btn-ghost overview-button" aria-label="ABC-overzicht" title="ABC-overzicht" @click="go(null)">
            <PhSquaresFour aria-hidden="true" /><span>ABC-overzicht</span>
          </button>
        </div>
        <div class="teacher-tools" role="group" aria-label="Leerkrachtbediening">
          <button class="btn btn-ghost goals-button" aria-label="Doelen" title="Doelen" @click="goalDialog.showModal()"><PhTarget aria-hidden="true" /><span>Doelen</span></button>
          <button class="btn btn-ghost draw-button" aria-label="Kies leerling" title="Kies leerling" @click="openDraw"><PhUserSwitch aria-hidden="true" /><span>Kies leerling</span></button>
          <div class="view-tools">
            <button class="btn btn-ghost icon" aria-label="Voorbereiding" title="Voorbereiding" @click="openPreparation"><PhSlidersHorizontal aria-hidden="true" /></button>
            <button class="btn btn-ghost icon" aria-label="Schermvullend" title="Schermvullend aan of uit" :aria-pressed="fullscreen || focusView" @click="toggleFull"><PhCornersOut aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </header>

    <section v-if="!active" class="surface agenda">
      <header class="agenda-heading">
        <p class="agenda-context">{{ lesson.context }}</p>
        <h1 ref="heading" tabindex="-1">{{ lesson.title }}</h1>
        <svg class="marker-rule" viewBox="0 0 112 10" aria-hidden="true" focusable="false">
          <path d="M2 5.3C29 3.2 71 3.8 108 1.5l2 5.2C75 7 28 8.6 1 8.5Z" fill="currentColor" />
        </svg>
      </header>
      <div class="phases" :style="{ '--phase-rows': phaseRows }">
        <section v-for="item in lesson.phases" :key="item.id" class="phase" :style="{ '--card-count': item.cards.length }">
          <div class="phasehead">
            <h2><span class="phase-letter">{{ item.id }}</span> {{ item.title }}</h2>
            <span class="phase-time"><PhClock aria-hidden="true" /><span>{{ item.time }}</span></span>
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
      <footer class="agenda-foot">
        <div class="agenda-legend" aria-label="Betekenis van de kleuren">
          <span v-for="(label, medium) in captions" :key="medium"><i :class="['swatch', `swatch-${medium}`]" aria-hidden="true"></i>{{ label }}</span>
        </div>
      </footer>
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
            <div class="think-clock"><span class="think-digits" role="timer" :aria-label="`Resterende denktijd: ${secondsLeft} seconden`">{{ clock }}</span><span class="think-status">{{ running ? 'Denktijd loopt' : secondsLeft === 0 ? 'Denktijd voorbij' : 'Denktijd' }}</span></div>
            <div class="think-rail" aria-hidden="true"><div class="think-fill" :style="{ width: `${secondsLeft / duration * 100}%` }"></div></div>
            <div class="think-controls">
              <button class="btn btn-primary" @click="toggleTimer">{{ running ? 'Pauzeer' : secondsLeft === 0 ? 'Opnieuw' : secondsLeft < duration ? 'Hervat' : 'Start denktijd' }}</button>
              <button v-if="running || secondsLeft < duration" class="btn btn-ghost" @click="resetTimer">Reset</button>
            </div>
          </div>
          <div class="think-speaker">
            <div aria-live="polite">
              <template v-if="speaker"><p class="think-kicker">Aan het woord</p><p class="think-name">{{ speaker }}</p></template>
              <p v-else class="think-wait">Laat iedereen eerst zelf nadenken. Na de denktijd kiest het bord een naam als je een lijst hebt ingevuld.</p>
            </div>
            <button class="btn btn-ghost" @click="pickNow">{{ speaker ? 'Andere naam' : 'Kies nu een naam' }}</button>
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

    <dialog ref="goalDialog" class="board-goals-dialog" aria-labelledby="goals-title">
      <div class="dialoghead"><h2 id="goals-title">Onze lesdoelen</h2><button class="btn btn-ghost" autofocus @click="goalDialog.close()">Sluit doelen</button></div>
      <LessonGoals :objectives="lesson.objectives" />
    </dialog>
    <dialog ref="drawDialog" class="draw-dialog" aria-labelledby="draw-title">
      <div class="dialoghead"><h2 id="draw-title">Naamkiezer</h2><button class="btn btn-ghost" autofocus @click="drawDialog.close()">Sluiten</button></div>
      <p v-if="drawnName" class="draw-name" role="status"><strong>{{ drawnName }}</strong></p>
      <p v-else>Er staan nog geen voornamen in de lijst.</p>
      <button v-if="drawnName" class="btn btn-ghost" @click="drawnName = drawName()">Andere naam</button>
      <button v-else class="btn btn-primary" @click="openPreparation">Naar voorbereiding</button>
    </dialog>
    <dialog ref="prepDialog" aria-labelledby="prep-title">
      <div class="dialoghead"><h2 id="prep-title">Vóór de les</h2><button class="btn btn-ghost" @click="prepDialog.close()">Sluiten</button></div>
      <label for="names">Aanwezige voornamen</label>
      <p id="names-hint">Vul één voornaam per regel in. De lijst blijft in deze browser en wordt niet doorgestuurd. Sla een lege lijst op om ze te wissen.</p>
      <textarea id="names" v-model="namesInput" aria-describedby="names-hint" rows="5" autocomplete="off" autofocus></textarea>
      <button class="btn btn-primary" @click="saveNames">Gebruik deze lijst</button>
      <p v-if="storageNotice" role="status">Dit apparaat laat geen opslag toe. De lijst werkt zolang het tabblad openblijft.</p>
    </dialog>
  </main>
  <PresentationModal :is-open="presentationOpen" :slides="active?.slides ?? []" @close="closePresentation" />
</template>

<style scoped src="./board.css"></style>
