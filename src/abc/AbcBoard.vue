<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  PhArrowLeft, PhArrowRight, PhMonitor, PhNotePencil,
  PhProjectorScreen, PhSlidersHorizontal, PhTarget, PhTicket,
} from '@phosphor-icons/vue'
import PresentationModal from '../components/modals/PresentationModal.vue'
import { enterBrowserFullscreen, exitBrowserFullscreen } from '../composables/useBrowserFullscreen.js'
import { useBoardNavigation } from '../composables/useBoardNavigation.js'
import LessonGoals from './LessonGoals.vue'
import BoardHeader from './BoardHeader.vue'
import BoardToolbox from './BoardToolbox.vue'
import BoardDialogHeader from './BoardDialogHeader.vue'
import ThoughtBubbleIcon from './ThoughtBubbleIcon.vue'
import TicketActivity from './TicketActivity.vue'
import PaperActivity from './PaperActivity.vue'
import GuidedActivity from './GuidedActivity.vue'
import LabActivity from './LabActivity.vue'
import { cardKinds, cardMeta } from './card-kinds.js'

const props = defineProps({
  lesson: { type: Object, required: true },
})
const icons = {
  recall: ThoughtBubbleIcon,
  presentation: PhProjectorScreen,
  paper: PhNotePencil,
  guided: PhMonitor,
  lab: PhSlidersHorizontal,
  exit: PhTicket,
  reflection: PhTarget,
}
const types = Object.fromEntries(cardKinds.map(kind => [kind, { ...cardMeta[kind], icon: icons[kind] }]))
const cardLabel = card => types[card.kind].label ?? card.title

const heading = ref(null)
const activityView = ref(null)
const goalDialog = ref(null), toolbox = ref(null)
const reviewingGoals = ref(false)
const focusView = ref(false), fullscreen = ref(false)

async function openGoals(review = false) {
  if (!goalDialog.value || goalDialog.value.open) return
  reviewingGoals.value = review
  goalDialog.value.showModal()
  await nextTick()
  goalDialog.value.querySelector('#goals-title')?.focus({ preventScroll: true })
}
const {
  order, phaseRows, active, isTicket, phase, index, next,
  presentationOpen, presentationCard, revealed, go, closePresentation,
} = useBoardNavigation({
  lesson: () => props.lesson,
  heading: () => heading.value ?? activityView.value?.heading ?? null,
  openGoals,
})

// De presentatie overneemt het scherm; een lopende denktijd stopt zoals voorheen.
watch(presentationOpen, open => {
  if (open) activityView.value?.resetTimer?.()
})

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
  document.removeEventListener('fullscreenchange', syncFull)
  window.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <main class="abc-board lesson-paper" :class="{ 'abc-focus': focusView, 'abc-overview': !active, 'abc-lab-view': active?.kind === 'lab' }" :inert="presentationOpen">
    <BoardHeader
      :subject="lesson.subject"
      :in-activity="Boolean(active)"
      :phase="phase"
      :fullscreen="fullscreen || focusView"
      @overview="go(null)"
      @goals="openGoals()"
      @toolbox="toolbox.open()"
      @fullscreen="toggleFull"
    />

    <section v-if="!active" class="surface agenda">
      <header class="agenda-heading">
        <h1 ref="heading" tabindex="-1">{{ lesson.title }}</h1>
      </header>
      <div class="phases" :style="{ '--phase-rows': phaseRows }">
        <section v-for="item in lesson.phases" :key="item.id" class="phase" :style="{ '--card-count': item.cards.length }">
          <div class="phasehead">
            <span class="phase-letter" aria-hidden="true">{{ item.id }}</span>
            <h2><span class="sr-only">{{ item.id + ' ' }}</span>{{ item.title }}</h2>
            <p class="phase-time"><span aria-hidden="true">± {{ item.time }}</span><span class="sr-only">Ongeveer {{ item.time }}</span></p>
          </div>
          <button v-for="card in item.cards" :key="card.id" :id="`abc-card-${card.id}`"
            :aria-haspopup="card.kind === 'reflection' ? 'dialog' : undefined" :class="['tile', 'paper-card', `tile-${types[card.kind].medium}`]" @click="go(card)">
            <component :is="types[card.kind].icon" class="tile-symbol" aria-hidden="true" />
            <span class="tile-copy">
              <strong>{{ cardLabel(card) }}</strong>
            </span>
          </button>
        </section>
      </div>
    </section>

    <section v-else-if="active.kind !== 'presentation'" :key="active.id" class="surface activity-sheet" :class="[{ ticket: isTicket }, `activity-${active.kind}`]">
      <TicketActivity v-if="isTicket" ref="activityView" :card="active" :icon="types[active.kind].icon"
        :revealed="revealed" @update:revealed="revealed = $event" />
      <PaperActivity v-else-if="active.kind === 'paper'" ref="activityView" :card="active" :icon="types.paper.icon" />
      <GuidedActivity v-else-if="active.kind === 'guided'" ref="activityView" :card="active" :icon="types.guided.icon" />
      <LabActivity v-else-if="active.kind === 'lab'" ref="activityView" :card="active" :icon="types.lab.icon" />

      <nav class="stepnav" aria-label="Lesbediening">
        <button v-if="index > 0" type="button" class="btn btn-ghost" @click="go(order[index - 1])"><PhArrowLeft aria-hidden="true" /> Terug</button>
        <button type="button" class="btn btn-ghost" @click="go(next)">
          {{ next ? cardLabel(next) : 'Naar overzicht' }} <PhArrowRight aria-hidden="true" />
        </button>
      </nav>
    </section>

    <dialog ref="goalDialog" class="teacher-dialog board-dialog board-goals-dialog" aria-labelledby="goals-title" @keydown.stop @keydown.esc.prevent="goalDialog.close()">
      <section class="board-goals-sheet lesson-paper">
        <BoardDialogHeader :title="reviewingGoals ? cardMeta.reflection.label : 'Onze lesdoelen'" title-id="goals-title" :icon="types.reflection.icon"
          close-label="Sluit doelen" @close="goalDialog.close()" />
        <div class="board-goals-scroll" role="region" aria-labelledby="goals-title" tabindex="0">
          <LessonGoals :objectives="lesson.objectives" :condition="lesson.objectiveCondition" />
        </div>
      </section>
    </dialog>
    <BoardToolbox ref="toolbox" :tools="lesson.tools" />
  </main>
  <PresentationModal :is-open="presentationOpen" :slides="presentationCard?.slides ?? []" @close="closePresentation" />
</template>

<style scoped src="./board.css"></style>
