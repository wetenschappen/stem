<script setup>
import PaperMarker from '../components/PaperMarker.vue'
import '../paper-theme.css'
import '../teacher/dialog.css'

defineProps({
  title: { type: String, required: true },
  titleId: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  closeLabel: { type: String, required: true },
})
defineEmits(['close'])
</script>

<template>
  <header class="board-dialog-head">
    <div class="board-dialog-title">
      <component :is="icon" aria-hidden="true" focusable="false" />
      <h2 :id="titleId">{{ title }}</h2>
    </div>
    <button type="button" class="btn btn-ghost" autofocus @click="$emit('close')">{{ closeLabel }}</button>
    <PaperMarker />
  </header>
</template>

<style>
/* Alleen de twee vensters op het lesbord krijgen dit uiterlijk. */
.teacher-dialog.board-dialog { border-color: var(--abc-rule) }
.board-dialog::backdrop {
  background: rgb(20 20 20 / .82);
  backdrop-filter: blur(14px);
}
</style>

<style scoped>
.board-dialog-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px clamp(8px, 2vw, 20px);
  margin-block-end: clamp(18px, 2.2vw, 30px);
}
.board-dialog-title { display: flex; align-items: center; gap: clamp(6px, 1.1vw, 12px); }
.board-dialog-title > svg {
  flex: none;
  width: clamp(24px, 2.8vw, 36px);
  height: clamp(24px, 2.8vw, 36px);
  color: var(--abc-marker);
}
.board-dialog-title h2 {
  color: var(--abc-marker);
  font: 700 clamp(27px, 3.2vw, 44px)/1.14 var(--abc-marker-font);
  overflow-wrap: anywhere;
}
.board-dialog-head .btn { padding-inline: clamp(8px, 1.2vw, 16px); background: var(--color-panel); }
.board-dialog-head .btn:hover { background: var(--color-panel-muted) }
.board-dialog-head .marker-rule { grid-column: 1 / -1; width: clamp(64px, 7vw, 84px) }
</style>
