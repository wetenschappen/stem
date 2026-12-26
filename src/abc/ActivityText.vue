<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import { splitActivityText } from './activity-text.js'

const props = defineProps({
  text: { type: String, default: '' },
  emphasis: { type: Array, default: () => [] },
  tone: { type: String, default: 'digital' },
})

const parts = computed(() => splitActivityText(props.text, props.emphasis))
</script>

<template>
  <template v-for="(part, index) in parts" :key="`${index}-${part.text}`">
    <strong v-if="part.emphasis" :class="['activity-emphasis', `activity-emphasis--${tone}`]"><MathText :text="part.text" /></strong>
    <MathText v-else :text="part.text" />
  </template>
</template>

<style scoped>
.activity-emphasis {
  font-weight: 800;
}
.activity-emphasis--digital { color: var(--color-digital) }
.activity-emphasis--paper { color: var(--color-workbook) }
</style>
