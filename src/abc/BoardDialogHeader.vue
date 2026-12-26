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
      <h2 :id="titleId" tabindex="-1">{{ title }}</h2>
    </div>
    <button type="button" class="btn btn-ghost board-dialog-close" autofocus @click="$emit('close')">{{ closeLabel }}</button>
    <PaperMarker />
  </header>
</template>

<style>
/* Alleen de twee vensters op het lesbord krijgen dit uiterlijk. */
.teacher-dialog.board-dialog { border-color: var(--abc-rule) }
body:has(.toolbox-dialog:modal, .board-goals-dialog:modal) { overflow: hidden }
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
.board-dialog-title { display: flex; align-items: center; gap: clamp(6px, 1.1vw, 12px); min-width: 0; }
.board-dialog-title > svg {
  flex: none;
  width: clamp(24px, 2.8vw, 36px);
  height: clamp(24px, 2.8vw, 36px);
  color: var(--abc-marker);
}
.board-dialog-title h2 {
  min-width: 0;
  margin: 0;
  color: var(--abc-marker);
  font: 700 clamp(27px, 3.2vw, 44px)/1.14 var(--abc-marker-font);
  overflow-wrap: anywhere;
  text-wrap: balance;
}
/* De kop krijgt programmatisch focus voor de lezer; dat is geen knopkader. */
.board-dialog-title h2:focus { outline: none; box-shadow: none }
.teacher-dialog.board-dialog .board-dialog-head .board-dialog-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 11px clamp(8px, 1.2vw, 16px) 16px;
  border: 0;
  border-radius: 0;
  color: var(--abc-marker);
  background: transparent;
  box-shadow: none;
  font-family: var(--abc-marker-font);
  font-size: clamp(20px, 1.6vw, 24px);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  white-space: normal;
  transition: none;
}
.teacher-dialog.board-dialog .board-dialog-head .board-dialog-close::after {
  position: absolute;
  inset-inline: 9px;
  bottom: 5px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
  content: '';
  pointer-events: none;
  transform: rotate(-.5deg);
}
.teacher-dialog.board-dialog .board-dialog-head .board-dialog-close:hover {
  color: var(--color-ink);
  background: transparent;
}
.teacher-dialog.board-dialog .board-dialog-head .board-dialog-close:focus-visible {
  color: var(--abc-marker);
  background: transparent;
  outline: 3px solid var(--color-digital);
  outline-offset: 3px;
  box-shadow: none;
}
.teacher-dialog.board-dialog .board-dialog-head .board-dialog-close:is(:hover, :focus-visible)::after { height: 4px }
.board-dialog-head .marker-rule { grid-column: 1 / -1; width: clamp(64px, 7vw, 84px) }
@media (max-width: 380px) {
  .board-dialog-head { grid-template-columns: minmax(0, 1fr); }
  .teacher-dialog.board-dialog .board-dialog-head .board-dialog-close { justify-self: start; }
}
</style>
