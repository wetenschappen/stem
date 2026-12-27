<script setup>
import { computed, ref } from 'vue'
import { PhArrowSquareOut, PhToolbox } from '@phosphor-icons/vue'
import BoardDialogHeader from './BoardDialogHeader.vue'

const props = defineProps({ tools: { type: Object, default: () => ({}) } })
const dialog = ref(null)
const toolboxScroll = ref(null)
const linkedTools = computed(() => Object.entries(props.tools ?? {})
  .filter(([, tool]) => typeof tool?.link?.href === 'string'
    && tool.link.href.trim()
    && typeof tool.link.label === 'string'
    && tool.link.label.trim()))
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
          <a class="tool-link" :href="tool.link.href" target="_blank" rel="noopener noreferrer">
            <span class="tool-link-label">{{ tool.link.label }}</span>
            <PhArrowSquareOut aria-hidden="true" focusable="false" />
          </a>
        </li>
      </ul>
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
.toolbox-dialog > :deep(.board-dialog-head) {
  flex: 0 0 auto;
  margin-block-end: clamp(12px, 1.8vw, 20px);
}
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
  gap: 4px;
  margin: 0;
  padding: 0 2px;
  list-style: none;
}
.tool-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  min-height: 44px;
  padding: 4px 2px;
  color: var(--color-ink);
  text-decoration: none;
}
.tool-link-label {
  min-width: 0;
  color: var(--color-ink);
  font-size: clamp(21px, 1.7vw, 25px);
  font-weight: 600;
  line-height: 1.25;
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-thickness: .075em;
  text-underline-offset: .15em;
}
.tool-link svg {
  width: 16px;
  height: 16px;
  flex: none;
  color: var(--color-ink);
}
.tool-link:hover .tool-link-label { text-decoration-thickness: .14em }
.toolbox-scroll .tool-link:focus-visible {
  outline: 3px solid var(--color-ink);
  outline-offset: -3px;
}
@media (forced-colors: active) {
  .toolbox-scroll:focus-visible,
  .toolbox-scroll .tool-link:focus-visible {
    outline-color: Highlight;
  }
}
</style>
