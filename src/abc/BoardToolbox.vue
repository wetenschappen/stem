<script setup>
import { ref } from 'vue'
import { PhArrowSquareOut, PhToolbox } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import BoardDialogHeader from './BoardDialogHeader.vue'

defineProps({ tools: { type: Object, default: () => ({}) } })
const dialog = ref(null)
const solution = ref(null)
function open() {
  if (solution.value) solution.value.open = false
  dialog.value.showModal()
}
const close = () => dialog.value.close()
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="teacher-dialog board-dialog toolbox-dialog lesson-paper" aria-labelledby="toolbox-title" @keydown.stop @keydown.esc.prevent="close">
    <BoardDialogHeader title="Toolbox" title-id="toolbox-title" :icon="PhToolbox" close-label="Sluit toolbox" @close="close" />
    <ul v-if="tools.links?.length" class="tool-links">
      <li v-for="link in tools.links" :key="link.href">
        <a :href="link.href" target="_blank" rel="noopener noreferrer">
          <span>{{ link.label }} <span class="sr-only">(nieuw tabblad)</span></span>
          <PhArrowSquareOut aria-hidden="true" />
        </a>
      </li>
    </ul>
    <details v-if="tools.solution" ref="solution" class="tool-solution">
      <summary>{{ tools.solution.title }}</summary>
      <div class="tool-solution-content">
        <p v-for="paragraph in tools.solution.paragraphs" :key="paragraph"><MathText :text="paragraph" /></p>
      </div>
    </details>
    <p v-if="!tools.links?.length && !tools.solution">Er zijn nog geen hulpmiddelen voor deze les.</p>
  </dialog>
</template>

<style scoped>
.tool-links { display:grid; gap:8px }
.tool-links a { display:flex; justify-content:space-between; align-items:center; min-height:48px; gap:8px; padding:8px 12px; color:var(--color-digital); background:var(--color-panel); border:1px solid var(--abc-rule); font-weight:650 }
.tool-links a:hover { text-decoration:underline; text-underline-offset:.18em }
.tool-links svg { width:20px; height:20px; flex:none }
.tool-links + .tool-solution { margin-block-start:12px }
.tool-solution summary { min-height:44px; padding-block:12px; cursor:pointer; font-weight:650 }
.tool-solution summary:hover { text-decoration:underline; text-underline-offset:.18em }
.tool-solution-content { display:grid; gap:10px; padding:12px 16px; background:var(--color-panel); border-inline-start:4px solid var(--color-digital) }
</style>
