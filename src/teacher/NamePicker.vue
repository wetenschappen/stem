<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { demoNames, demoPickerPassword } from '../data/demo-roster.js'
import { createNamePicker } from './names.js'
import './dialog.css'

const props = defineProps({ names: { type: Array, default: () => demoNames } })
const dialog = ref(null)
const field = ref(null)
const again = ref(null)
const closeButton = ref(null)
const password = ref('')
const invalid = ref(false)
const unlocked = ref(false)
const name = ref('')
const draw = createNamePicker(props.names)

function openWithN(event) {
  if (event.defaultPrevented || event.isComposing || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.key?.toLowerCase() !== 'n') return
  if (dialog.value?.open || event.target?.closest?.('textarea, select, input:not([type=radio]):not([type=checkbox]), [contenteditable]:not([contenteditable=false])')) return
  event.preventDefault()
  event.stopPropagation()
  resetPicker()
  dialog.value.showModal()
  nextTick(() => field.value?.focus())
}

function resetPicker() {
  if (dialog.value?.open) return
  unlocked.value = false
  invalid.value = false
  password.value = ''
  name.value = ''
}

async function unlock() {
  invalid.value = password.value !== demoPickerPassword
  password.value = ''
  if (invalid.value) {
    field.value?.focus()
    return
  }
  unlocked.value = true
  name.value = draw()
  await nextTick()
  const nextButton = again.value ?? closeButton.value
  nextButton?.focus()
}

function closePicker() { dialog.value?.close() }
onMounted(() => window.addEventListener('keydown', openWithN, true))
onUnmounted(() => window.removeEventListener('keydown', openWithN, true))
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="teacher-dialog name-picker"
      aria-labelledby="picker-title"
      @close="resetPicker"
      @keydown.stop
      @keydown.esc.prevent="closePicker"
    >
      <header class="teacher-dialog-head">
        <h2 id="picker-title">Naamkiezer</h2>
        <button ref="closeButton" type="button" class="btn btn-ghost" aria-label="Sluit naamkiezer" @click="closePicker">Sluiten</button>
      </header>
      <form v-if="!unlocked" @submit.prevent="unlock">
        <label for="picker-pass">Wachtwoord</label>
        <input id="picker-pass" ref="field" v-model="password" type="password" autocomplete="off" required :aria-invalid="invalid || undefined" />
        <p v-if="invalid" role="alert">Onjuist wachtwoord.</p>
        <button type="submit" class="btn btn-primary">Ontgrendel naamkiezer</button>
      </form>
      <template v-else>
        <p class="picked-name" :class="{ empty: !name }" role="status">{{ name || 'Geen namen beschikbaar.' }}</p>
        <button v-if="name" ref="again" type="button" class="btn btn-primary" @click="name = draw()">Andere naam</button>
      </template>
    </dialog>
  </Teleport>
</template>

<style scoped>
.name-picker form { display:grid; gap:10px; justify-items:start }
.name-picker label { font-weight:600 }
.name-picker input { width:100%; min-height:44px; padding:8px 12px; border:2px solid var(--color-line) }
.name-picker form p { color:var(--color-presentation); font-weight:600 }
.picked-name { margin-block:12px 20px; font-size:clamp(34px,6vw,64px); font-weight:700; overflow-wrap:anywhere }
.picked-name.empty { font-size: inherit; font-weight: 500 }
</style>
