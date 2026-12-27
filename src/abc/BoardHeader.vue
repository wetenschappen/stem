<script setup>
import { PhArrowLeft, PhArrowsInSimple, PhCornersOut, PhMathOperations, PhPlanet, PhTarget, PhToolbox } from '@phosphor-icons/vue'

const startUrl = import.meta.env.BASE_URL

defineProps({
  subject: { type: String, required: true },
  inActivity: Boolean,
  phase: Object,
  fullscreen: Boolean,
})
defineEmits(['overview', 'goals', 'toolbox', 'fullscreen'])
</script>

<template>
  <header class="toolbar">
    <div class="toolbar-inner" :class="{ 'with-phase': inActivity && phase }">
      <a class="board-subject" :href="startUrl" :aria-label="`${subject} – naar de STEM-startpagina`">
        <PhPlanet v-if="subject === 'Fysica'" class="subject-icon" aria-hidden="true" focusable="false" />
        <PhMathOperations v-else-if="subject === 'Wiskunde'" class="subject-icon subject-icon--math" aria-hidden="true" focusable="false" />
        <span class="subject-title">{{ subject }}</span>
      </a>
      <div v-if="inActivity" class="board-trail">
        <button type="button" class="board-context board-back" @click="$emit('overview')">
          <PhArrowLeft aria-hidden="true" />
          <span>ABC-overzicht</span>
        </button>
        <span v-if="phase" class="board-phase" aria-current="step">
          <b>{{ phase.id }}</b> {{ phase.title }}
        </span>
      </div>
      <span v-else class="board-context board-current" aria-current="page">Lesbord</span>
      <div class="board-tools" role="group" aria-label="Bediening lesbord">
        <button type="button" class="header-action" aria-haspopup="dialog" @click="$emit('goals')"><PhTarget aria-hidden="true" /><span>Doelen</span></button>
        <button type="button" class="header-action" aria-haspopup="dialog" @click="$emit('toolbox')"><PhToolbox aria-hidden="true" /><span>Toolbox</span></button>
        <button type="button" class="header-action full-toggle" aria-label="Schermvullend" title="Schermvullend aan of uit" :aria-pressed="fullscreen" @click="$emit('fullscreen')">
          <PhArrowsInSimple v-if="fullscreen" aria-hidden="true" />
          <PhCornersOut v-else aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.toolbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--chalkboard);
  color: var(--chalk);
}
.toolbar-inner {
  display:grid;
  grid-template-areas:'subject context tools';
  grid-template-columns:auto auto 1fr;
  align-items:center;
  column-gap:clamp(12px,2vw,28px);
  max-width:1440px;
  min-height:62px;
  margin-inline:auto;
  padding-inline:var(--abc-inset);
}
.board-subject { grid-area:subject; justify-self:start; display:flex; align-items:center; gap:clamp(8px,1vw,14px); min-height:44px; color:inherit; text-decoration:none }
.board-subject:hover .subject-title { text-decoration:underline; text-underline-offset:.14em }
.subject-icon { width:42px; height:42px; flex:none; color:var(--chalk-note) }
.subject-title { color:var(--chalk); font-family:var(--abc-marker-font); font-size:clamp(25px,2.6vw,35px); font-weight:700; line-height:1 }
.board-trail { grid-area:context; display:flex; align-items:center; gap:clamp(12px,1.8vw,26px); min-width:0 }
.board-phase { min-width:0; color:var(--chalk); font-size:clamp(18px,1.5vw,23px); font-weight:600; line-height:1.2; overflow-wrap:anywhere }
.board-phase b { font:700 1.15em/1 var(--abc-marker-font); margin-inline-end:.15em }
.board-context,
.header-action {
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.15;
}
.board-context {
  grid-area:context;
  justify-self:start;
  display:flex;
  align-items:center;
  gap:8px;
  position:relative;
  isolation:isolate;
  min-height:44px;
  padding-inline:14px;
  color:var(--chalkboard);
  white-space:nowrap;
}
/* Knip alleen het papieren vlak af, niet het klikvlak of de focusrand. */
.board-context::before {
  content:'';
  position:absolute;
  inset:0;
  z-index:-1;
  background:var(--tab-paper);
  clip-path:var(--tab-cut);
}
.board-back { cursor:pointer }
.board-back:hover::before { background:var(--tab-hover) }
.board-back svg { width:18px; height:18px; flex:none }
.board-tools { grid-area:tools; justify-self:end; display:flex; align-items:center; gap:clamp(4px,.75vw,10px) }
.header-action { display:flex; align-items:center; justify-content:center; gap:8px; min-width:44px; min-height:44px; padding:8px 12px; background:var(--tool-surface); color:var(--chalk); cursor:pointer }
.header-action:is(:hover,[aria-pressed='true']) { background:var(--tool-active) }
.toolbar :is(button, a):focus-visible { outline:3px solid var(--chalk); outline-offset:2px; box-shadow:none }
.toolbar .board-back:focus-visible { outline-color:var(--chalkboard); outline-offset:-5px }
.header-action svg { width:20px; height:20px; flex:none }
.full-toggle { align-self:stretch; padding-inline:8px }
@media (max-width:640px) {
  .toolbar-inner { min-height:60px; column-gap:8px }
  .toolbar-inner.with-phase { column-gap:4px }
  .subject-icon { width:30px; height:30px }
  .board-context { padding-inline:10px; min-height:46px }
  .board-back { gap:5px }
  .board-context, .header-action { font-size:13px; line-height:15px }
  .header-action { flex-direction:column; gap:3px; padding:4px 7px }
}
/* Op tussenmaten past de fase onder het vak, binnen de bestaande balkhoogte.
   De terugtab en de drie lesacties houden hun eigen kolom en klikvlak. */
@media (min-width:481px) and (max-width:760px) {
  .toolbar-inner.with-phase {
    grid-template-areas:'subject context tools' 'phase context tools';
    grid-template-rows:auto auto;
    align-content:center;
    min-height:62px;
  }
  .with-phase .board-trail { display:contents }
  .with-phase .board-phase { grid-area:phase }
  .with-phase .board-subject { min-height:0 }
  .with-phase .subject-icon { width:32px; height:32px }
}
@media (max-width:480px) {
  .toolbar-inner {
    grid-template-areas:'subject tools' 'context context';
    grid-template-columns:1fr auto;
    grid-template-rows:54px auto;
    padding-block-end:6px;
  }
  .board-context { min-height:44px }
  .header-action { padding-block:3px }
  .board-current { min-height:36px }
}
@media (max-width:360px) {
  .toolbar-inner:has(.subject-icon--math) { column-gap:4px; padding-inline-end:8px }
  .board-subject:has(.subject-icon--math) { gap:4px }
  .subject-icon--math { width:22px; height:22px }
  .toolbar-inner:has(.subject-icon--math) .header-action { padding-inline:2px }
}
</style>
