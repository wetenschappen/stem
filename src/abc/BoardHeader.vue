<script setup>
import { PhArrowLeft, PhArrowsInSimple, PhCornersOut, PhPlanet, PhTarget, PhToolbox } from '@phosphor-icons/vue'

defineProps({
  subject: { type: String, required: true },
  inActivity: Boolean,
  fullscreen: Boolean,
})
defineEmits(['overview', 'goals', 'toolbox', 'fullscreen'])
</script>

<template>
  <header class="toolbar">
    <div class="toolbar-inner">
      <div class="board-subject">
        <PhPlanet v-if="subject === 'Fysica'" class="subject-icon" aria-hidden="true" focusable="false" />
        <span class="subject-title">{{ subject }}</span>
      </div>
      <button v-if="inActivity" type="button" class="board-context board-back" @click="$emit('overview')">
        <PhArrowLeft aria-hidden="true" />
        <span>ABC-overzicht</span>
      </button>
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
  --chalkboard: #192d27;
  --chalk: #f7faf1;
  --chalk-note: #cbdccc;
  --tool-surface: #30483e;
  --tool-active: #3c594c;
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
  min-height:72px;
  margin-inline:auto;
  padding-inline:var(--abc-inset);
}
.board-subject { grid-area:subject; display:flex; align-items:center; gap:clamp(8px,1vw,14px) }
.subject-icon { width:42px; height:42px; flex:none; color:var(--chalk-note) }
.subject-title { color:var(--chalk); font-family:var(--abc-marker-font); font-size:clamp(25px,2.6vw,35px); font-weight:700; line-height:1 }
.board-context {
  grid-area:context;
  align-self:end;
  justify-self:start;
  display:flex;
  align-items:center;
  gap:8px;
  padding-inline:14px;
  font-size:16px;
  font-weight:600;
  line-height:1.2;
  color:var(--chalkboard);
  white-space:nowrap;
}
/* De huidige pagina sluit aan op het lichte papier; de terugknop staat los. */
.board-current {
  min-height:56px;
  padding-block-end:10px;
  background:var(--abc-sheet);
  clip-path:polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);
}
.board-back { align-self:center; min-height:44px; background:var(--chalk-note); cursor:pointer }
.board-back:hover { background:var(--chalk) }
.board-back svg { width:18px; height:18px; flex:none }
.board-tools { grid-area:tools; justify-self:end; display:flex; align-items:center; gap:clamp(4px,.75vw,10px) }
.header-action { display:flex; align-items:center; justify-content:center; gap:8px; min-width:44px; min-height:44px; padding:8px 12px; background:var(--tool-surface); color:var(--chalk); cursor:pointer; font-size:16px; font-weight:600; line-height:1.15 }
.header-action:is(:hover,[aria-pressed='true']) { background:var(--tool-active) }
.toolbar button:focus-visible { outline:3px solid var(--chalk); outline-offset:2px; box-shadow:none }
.header-action svg { width:20px; height:20px; flex:none }
.full-toggle { align-self:stretch; padding-inline:8px }
@media (max-width:640px) {
  .toolbar-inner { min-height:64px; column-gap:8px }
  .subject-icon { width:30px; height:30px }
  .board-context { padding-inline:10px; font-size:14px }
  .header-action { flex-direction:column; gap:3px; padding:4px 7px; font-size:13px }
}
@media (max-width:480px) {
  .toolbar-inner {
    grid-template-areas:'subject tools' 'context context';
    grid-template-columns:1fr auto;
    grid-template-rows:58px auto;
  }
  .board-current { min-height:34px; padding-block-end:0 }
  .board-back { margin-block-end:4px }
}
</style>
