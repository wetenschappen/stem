<script setup>
import { PhArrowLeft, PhArrowsInSimple, PhCornersOut, PhTarget, PhToolbox } from '@phosphor-icons/vue'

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
      <component
        :is="inActivity ? 'button' : 'div'"
        class="board-nav"
        :class="{ 'board-back': inActivity }"
        :type="inActivity ? 'button' : undefined"
        :aria-label="inActivity ? 'ABC-overzicht' : undefined"
        @click="inActivity && $emit('overview')"
      >
        <svg v-if="subject === 'Fysica'" class="subject-sketch" viewBox="0 0 42 46" aria-hidden="true" focusable="false">
          <!-- Krijtschets: ophangpunt, ruststand en uitgeslagen slinger. -->
          <path d="M5 6h27" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          <path d="M16 11v26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 4" />
          <path d="m16 7 11 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <circle cx="16" cy="7" r="2.3" fill="currentColor" />
          <circle cx="29.5" cy="34" r="5.1" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
        <span class="subject-copy">
          <span class="subject-title">{{ subject }}</span>
          <span v-if="inActivity" class="board-location"><PhArrowLeft aria-hidden="true" /> ABC-overzicht</span>
          <span v-else class="board-location">Lesbord</span>
        </span>
      </component>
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
.toolbar-inner { display:flex; align-items:center; justify-content:space-between; gap:12px; max-width:1440px; min-height:72px; margin-inline:auto; padding:8px var(--abc-inset) }
.board-nav { display:flex; align-items:center; gap:clamp(8px,1vw,14px); min-height:48px; text-align:left }
.subject-sketch { width:42px; height:46px; flex:none; color:var(--chalk-note) }
.subject-copy { display:grid; justify-items:start; gap:1px }
.subject-title { color:var(--chalk); font-family:var(--abc-marker-font); font-size:clamp(25px,2.6vw,35px); font-weight:700; line-height:1 }
.board-location { display:flex; align-items:center; gap:5px; font-size:16px; font-weight:550; line-height:1.2; color:var(--chalk-note) }
.board-back { cursor:pointer }
.board-back:is(:hover,:focus-visible) .board-location { text-decoration:underline; text-underline-offset:.18em }
.board-location svg { width:1em; height:1em; flex:none }
.board-tools { display:flex; align-items:center; gap:clamp(4px,.75vw,10px) }
.header-action { display:flex; align-items:center; justify-content:center; gap:8px; min-width:44px; min-height:44px; padding:8px 12px; background:var(--tool-surface); color:var(--chalk); cursor:pointer; font-size:16px; font-weight:600; line-height:1.15 }
.header-action:is(:hover,[aria-pressed='true']) { background:var(--tool-active) }
.toolbar button:focus-visible { outline:3px solid var(--chalk); outline-offset:2px; box-shadow:none }
.header-action svg { width:20px; height:20px; flex:none }
.full-toggle { align-self:stretch; padding-inline:8px }
@media (max-width:560px) {
  .toolbar-inner { min-height:64px; gap:6px; padding-inline:12px }
  .subject-sketch { width:30px; height:33px }
  .board-location { font-size:14px }
  .header-action { flex-direction:column; gap:3px; padding:4px 7px; font-size:13px }
}
@media (max-width:350px) { .board-back .subject-sketch { display:none } }
</style>
