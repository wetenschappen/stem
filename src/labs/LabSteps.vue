<script setup>
import { nextTick, ref } from 'vue'

const props = defineProps({
  steps: { type: Array, required: true },
  modelValue: { type: String, required: true },
  idPrefix: { type: String, required: true },
  label: { type: String, default: 'Labonderdelen' },
})
const emit = defineEmits(['update:modelValue'])

const buttons = ref([])

function select(id, moveFocus = false) {
  emit('update:modelValue', id)
  if (!moveFocus) return
  nextTick(() => {
    const index = props.steps.findIndex(step => step.id === id)
    buttons.value[index]?.focus()
  })
}

function onKeydown(event, index) {
  const count = props.steps.length
  let nextIndex = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % count
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + count) % count
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = count - 1
  if (nextIndex === null) return
  event.preventDefault()
  select(props.steps[nextIndex].id, true)
}
</script>

<template>
  <div class="lab-steps" role="tablist" :aria-label="label">
    <button
      v-for="(step, index) in steps"
      :key="step.id"
      ref="buttons"
      type="button"
      class="lab-step"
      role="tab"
      :data-step="step.id"
      :id="`${idPrefix}-tab-${step.id}`"
      :aria-selected="modelValue === step.id ? 'true' : 'false'"
      :aria-controls="`${idPrefix}-panel-${step.id}`"
      :tabindex="modelValue === step.id ? 0 : -1"
      @click="select(step.id)"
      @keydown="onKeydown($event, index)">
      {{ step.label }}
    </button>
  </div>
</template>
