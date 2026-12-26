<script setup>
import { ref } from 'vue'
import ActivityText from './ActivityText.vue'

defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
})

const heading = ref(null)
defineExpose({ heading })
</script>

<template>
  <div class="activity-main">
    <h1 ref="heading" tabindex="-1" class="activity-title activity-title--with-icon">
      <component :is="icon" class="activity-icon activity-icon-paper" aria-hidden="true" focusable="false" />
      <span><ActivityText :text="card.heading ?? card.title" :emphasis="card.headingEmphasis ?? []" tone="paper" /></span>
    </h1>
    <div class="activity-copy paper-reading">
      <ol class="tasks">
        <li v-for="(instruction, i) in card.instructions" :key="instruction"><ActivityText :text="instruction" :emphasis="card.instructionEmphasis?.[i] ?? []" tone="paper" /></li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
/* Schriftwerk krijgt één kop met het icoon; de stappen staan vrij van de nummers. */
.activity-sheet.activity-paper .tasks {
  list-style: decimal outside;
  max-width: 74rem;
  margin: 0;
  padding-inline-start: 1.7em;
}
.activity-sheet.activity-paper .tasks li {
  max-width: 70ch;
  padding-inline-start: .12em;
  color: var(--color-ink);
  font-size: clamp(24px, 2.2vw, 32px);
  font-weight: 600;
  line-height: 1.42;
}
.activity-sheet.activity-paper .tasks li + li { margin-block-start: clamp(16px, 2.2dvh, 28px) }
.activity-sheet.activity-paper .tasks li::marker {
  color: var(--color-workbook);
  font-size: 1.35em;
  font-weight: 800;
}
@media (max-width: 480px) {
  .activity-sheet.activity-paper .tasks { padding-inline-start: 1.5em }
  .activity-sheet.activity-paper .tasks li { font-size: clamp(22px, 6vw, 26px) }
}
</style>
