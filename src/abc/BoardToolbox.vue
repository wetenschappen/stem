<script setup>
import { ref } from 'vue'
import { PhArrowSquareOut, PhToolbox } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import BoardDialogHeader from './BoardDialogHeader.vue'

defineProps({ tools: { type: Object, default: () => ({}) } })
const dialog = ref(null)
const toolboxScroll = ref(null)
function open() {
  toolboxScroll.value.querySelectorAll('details[open]').forEach(section => { section.open = false })
  dialog.value.showModal()
  toolboxScroll.value.scrollTop = 0
}
const close = () => dialog.value.close()
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="teacher-dialog board-dialog toolbox-dialog lesson-paper" aria-labelledby="toolbox-title" @keydown.stop @keydown.esc.prevent="close">
    <BoardDialogHeader title="Toolbox" title-id="toolbox-title" :icon="PhToolbox" close-label="Sluit toolbox" @close="close" />
    <div ref="toolboxScroll" class="toolbox-scroll" role="region" aria-labelledby="toolbox-title" tabindex="0">
      <details v-for="(tool, id) in tools" :key="id" name="toolbox-section" class="tool-disclosure" :class="`tool-${id}`">
        <summary><span>{{ tool.title }}</span></summary>
        <div class="tool-disclosure-content">
          <a v-if="tool.link" class="tool-link" :href="tool.link.href" :aria-describedby="tool.instruction ? `tool-${id}-instruction` : undefined" target="_blank" rel="noopener noreferrer">
            <span>{{ tool.link.label }} <span class="sr-only">(nieuw tabblad)</span></span>
            <PhArrowSquareOut aria-hidden="true" />
          </a>
          <p v-if="tool.instruction" :id="`tool-${id}-instruction`" class="tool-link-instruction"><MathText :text="tool.instruction" /></p>
          <p v-for="step in tool.steps" :key="step.title">
            <strong>{{ step.title }}:</strong> <MathText :text="step.text" />
          </p>
        </div>
      </details>
      <p v-if="!Object.keys(tools).length" class="toolbox-empty">Er zijn nog geen hulpmiddelen voor deze les.</p>
    </div>
  </dialog>
</template>

<style scoped>
.toolbox-dialog[open] {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
}
.toolbox-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
.toolbox-scroll:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: -3px;
}
@media (forced-colors: active) {
  .toolbox-scroll:focus-visible {
    outline-color: Highlight;
  }
}
.tool-disclosure + .tool-disclosure { margin-block-start: 8px }
.tool-disclosure summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 54px;
  padding: 10px 12px;
  border: 0;
  border-inline-start: 6px solid var(--color-digital);
  color: var(--color-ink);
  background: var(--color-panel);
  font-size: clamp(20px, 1.6vw, 24px);
  font-weight: 650;
  line-height: 1.25;
  list-style: none;
  cursor: pointer;
}
.tool-disclosure summary::-webkit-details-marker { display: none }
.tool-disclosure summary > span { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere }
.tool-disclosure summary::after {
  width: .65em;
  height: .65em;
  flex: none;
  margin-inline-end: .15em;
  border-inline-end: 2px solid currentColor;
  border-block-end: 2px solid currentColor;
  content: '';
  transform: rotate(45deg) translate(-.08em, -.08em);
}
.tool-disclosure[open] summary::after { transform: rotate(225deg) translate(-.08em, -.08em) }
.toolbox-dialog :is(.tool-disclosure summary, .tool-link):focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: -3px;
}
.tool-disclosure-content {
  display: grid;
  gap: 6px;
  min-width: 0;
  padding: 0 12px 14px;
  border-inline-start: 6px solid var(--color-digital);
  color: var(--color-ink);
  background: var(--color-panel);
  font-size: clamp(18px, 1.45vw, 19px);
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.tool-disclosure-content p { margin: 0; min-width: 0 }
.tool-disclosure-content strong { color: var(--abc-marker); font-weight: 700 }
.tool-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 0;
  min-height: 54px;
  padding: 6px 0;
  color: var(--color-digital);
  background: var(--color-panel);
  font-size: clamp(18px, 1.45vw, 19px);
  font-weight: 650;
  line-height: 1.3;
  text-underline-offset: .18em;
}
.tool-link > span { min-width: 0; overflow-wrap: anywhere }
.tool-link svg { width: 22px; height: 22px; flex: none }
.tool-link:hover { text-decoration-thickness: 2px }
.toolbox-empty { margin: 0; font-size: clamp(20px, 1.6vw, 24px); line-height: 1.5 }
</style>
