<script setup>
import { ref } from 'vue'
import { PhArrowSquareOut } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import '../teacher/dialog.css'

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
  <dialog ref="dialog" class="teacher-dialog toolbox-dialog" aria-labelledby="toolbox-title" @keydown.stop @keydown.esc.prevent="close">
    <header class="teacher-dialog-head">
      <h2 id="toolbox-title">Toolbox</h2>
      <button type="button" class="btn btn-ghost" autofocus @click="close">Sluit toolbox</button>
    </header>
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
      <p v-for="paragraph in tools.solution.paragraphs" :key="paragraph"><MathText :text="paragraph" /></p>
    </details>
    <p v-if="!tools.links?.length && !tools.solution">Er zijn nog geen hulpmiddelen voor deze les.</p>
  </dialog>
</template>

<style scoped>
.tool-links { display:grid; gap:8px }
.tool-links a { display:flex; justify-content:space-between; align-items:center; min-height:48px; gap:8px; padding:8px 12px; color:var(--color-digital); background:var(--color-paper); font-weight:650 }
.tool-links a:hover { text-decoration:underline; text-underline-offset:.18em }
.tool-links svg { width:20px; height:20px; flex:none }
.tool-solution { margin-block-start:12px; padding:0 12px; border-inline-start:3px solid var(--color-digital) }
.tool-solution summary { min-height:44px; padding-block:12px; cursor:pointer; font-weight:650 }
.tool-solution p { padding-block-end:12px }
</style>
