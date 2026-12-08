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
      <button v-if="inActivity" type="button" class="board-nav board-back" aria-label="ABC-overzicht" @click="$emit('overview')">
        <span class="subject-title">{{ subject }}</span>
        <span class="board-location"><PhArrowLeft aria-hidden="true" /> ABC-overzicht</span>
      </button>
      <div v-else class="board-nav">
        <span class="subject-title">{{ subject }}</span>
        <span class="board-location">Lesbord</span>
      </div>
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
.toolbar { position:sticky; top:0; z-index:10; background:var(--color-panel); color:var(--color-ink); }
.toolbar-inner { display:flex; align-items:center; justify-content:space-between; gap:12px; max-width:1440px; min-height:72px; margin-inline:auto; padding:8px var(--abc-inset) }
.board-nav { display:grid; justify-items:start; gap:2px; min-height:48px; align-content:center; text-align:left }
.subject-title { font-size:clamp(22px,2.1vw,28px); font-weight:700; line-height:1.1; color:var(--abc-marker) }
.board-location { display:flex; align-items:center; gap:5px; font-size:16px; font-weight:550; line-height:1.2; color:var(--color-ink-soft) }
.board-back { cursor:pointer }
.board-back:is(:hover,:focus-visible) .board-location { text-decoration:underline; text-underline-offset:.18em }
.board-location svg { width:1em; height:1em; flex:none }
.board-tools { display:flex; align-items:center; gap:clamp(4px,.75vw,10px) }
.header-action { display:flex; align-items:center; justify-content:center; gap:8px; min-width:44px; min-height:44px; padding:8px 12px; background:#edf3e9; color:var(--abc-marker); cursor:pointer; font-size:16px; font-weight:600; line-height:1.15 }
.header-action:is(:hover,[aria-pressed='true']) { background:#dae8d8 }
.header-action svg { width:20px; height:20px; flex:none }
.full-toggle { align-self:stretch; padding-inline:8px }
@media (max-width:560px) {
  .toolbar-inner { min-height:64px; gap:6px; padding-inline:12px }
  .board-location { font-size:14px }
  .header-action { flex-direction:column; gap:3px; padding:4px 7px; font-size:13px }
}
</style>
