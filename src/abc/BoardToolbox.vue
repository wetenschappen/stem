<script setup>
import { computed, ref } from 'vue'
import { PhArrowSquareOut, PhToolbox } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import BoardDialogHeader from './BoardDialogHeader.vue'

const props = defineProps({ tools: { type: Object, default: () => ({}) } })
const dialog = ref(null)
const toolboxScroll = ref(null)
const linkedTools = computed(() => Object.entries(props.tools ?? {})
  .filter(([, tool]) => typeof tool?.link?.href === 'string' && tool.link.href.trim()))
function open() {
  if (!dialog.value || dialog.value.open) return
  dialog.value.showModal()
  toolboxScroll.value.scrollTop = 0
}
const close = () => dialog.value?.close()
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="teacher-dialog board-dialog toolbox-dialog lesson-paper" aria-labelledby="toolbox-title" @keydown.stop @keydown.esc.prevent="close">
    <BoardDialogHeader title="Toolbox" title-id="toolbox-title" :icon="PhToolbox" close-label="Sluit toolbox" @close="close" />
    <div ref="toolboxScroll" class="toolbox-scroll" role="region" aria-labelledby="toolbox-title" tabindex="0">
      <ul v-if="linkedTools.length" class="tool-list" role="list">
        <li v-for="[id, tool] in linkedTools" :key="id" class="tool-item" :class="`tool-${id}`">
          <a class="tool-link" :href="tool.link.href" :aria-describedby="tool.instruction ? `tool-${id}-instruction` : undefined" target="_blank" rel="noopener noreferrer">
            <span class="tool-link-copy">
              <span class="tool-link-label">{{ tool.link.label || tool.title }}</span>
              <span v-if="tool.title && tool.link.label && tool.title !== tool.link.label" class="tool-link-title">{{ tool.title }}</span>
            </span>
            <span class="sr-only">(nieuw tabblad)</span>
            <PhArrowSquareOut aria-hidden="true" focusable="false" />
          </a>
          <p v-if="tool.instruction" :id="`tool-${id}-instruction`" class="tool-link-instruction"><MathText :text="tool.instruction" /></p>
        </li>
      </ul>
      <p v-else class="toolbox-empty">Er zijn nog geen hulpmiddelen voor deze les.</p>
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
.toolbox-dialog > :deep(.board-dialog-head) { flex: 0 0 auto }
.toolbox-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  padding: 2px 4px;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  color: var(--color-ink);
}
.toolbox-scroll:focus-visible {
  outline: 3px solid var(--color-ink);
  outline-offset: -3px;
}
.tool-list {
  display: grid;
  gap: clamp(12px, 2.4dvh, 24px);
  margin: 0;
  padding: 0;
  list-style: none;
}
.tool-item {
  min-width: 0;
}
.tool-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  min-height: 54px;
  padding: 6px 6px 6px 0;
  color: inherit;
  background: transparent;
  text-decoration: none;
}
.tool-link:focus-visible {
  outline: 3px solid var(--color-ink);
  outline-offset: -3px;
}
.tool-link-copy {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 12px;
  min-width: 0;
}
.tool-link-title {
  font-size: clamp(16px, 1.25vw, 18px);
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.tool-link-label {
  font-size: clamp(20px, 1.6vw, 24px);
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-underline-offset: .16em;
}
.tool-link svg { width: 20px; height: 20px; flex: none }
.tool-link:hover .tool-link-label { text-decoration-thickness: 2px }
.tool-link-instruction {
  margin: 0;
  font-size: clamp(15px, 1.15vw, 17px);
  line-height: 1.38;
  overflow-wrap: anywhere;
}
.toolbox-empty {
  margin: 0;
  padding: 16px 4px;
  font-size: clamp(20px, 1.6vw, 24px);
  line-height: 1.45;
}
@media (forced-colors: active) {
  .toolbox-scroll:focus-visible,
  .tool-link:focus-visible {
    outline-color: Highlight;
  }
}
</style>
