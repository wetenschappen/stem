<script setup>
import { ref } from 'vue'
import ActivityText from './ActivityText.vue'

defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
})

const heading = ref(null)
const extraInstructionsShown = ref(false)
defineExpose({ heading })
</script>

<template>
  <div class="activity-main">
    <h1 ref="heading" tabindex="-1" class="activity-title activity-title--with-icon">
      <component :is="icon" class="activity-icon" aria-hidden="true" focusable="false" />
      <span><ActivityText :text="card.heading ?? card.title" :emphasis="card.headingEmphasis ?? []" tone="ink" /></span>
    </h1>
    <div class="activity-copy paper-reading">
      <ol class="tasks">
        <li v-for="(instruction, i) in card.instructions" :key="`${i}-${instruction}`"><ActivityText :text="instruction" :emphasis="card.instructionEmphasis?.[i] ?? []" tone="ink" /></li>
      </ol>
      <button
        v-if="card.extraInstructions?.length"
        type="button"
        class="btn btn-ghost paper-extra-toggle"
        :aria-expanded="extraInstructionsShown"
        :aria-label="extraInstructionsShown ? 'Verberg extra opdrachten' : 'Sneller klaar? Toon facultatieve opdrachten'"
        aria-controls="paper-extra"
        @click="extraInstructionsShown = !extraInstructionsShown"
      >
        {{ extraInstructionsShown ? 'Verberg extra opdrachten' : 'Sneller klaar?' }}
      </button>
      <section v-if="card.extraInstructions?.length" v-show="extraInstructionsShown" id="paper-extra" class="paper-extra" aria-labelledby="paper-extra-heading">
        <h2 id="paper-extra-heading" class="paper-extra-heading">Extra op papier</h2>
        <ul class="tasks paper-extra-tasks">
          <li v-for="(instruction, i) in card.extraInstructions" :key="`${i}-${instruction}`"><ActivityText :text="instruction" /></li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Schriftwerk krijgt één kop met het icoon; de stappen staan vrij van de nummers. */
.activity-sheet.activity-paper .activity-title { color: var(--color-ink) }
.activity-sheet.activity-paper .activity-title .activity-icon { color: inherit }
.activity-sheet.activity-paper .paper-extra-toggle {
  max-width: 100%;
  margin-block-start: clamp(12px, 2dvh, 24px);
  text-align: start;
}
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
.activity-sheet.activity-paper .paper-extra {
  margin-block-start: clamp(18px, 2.4dvh, 30px);
}
.activity-sheet.activity-paper .paper-extra-heading {
  margin: 0 0 clamp(8px, 1.2dvh, 14px);
  color: var(--color-ink);
  font-family: inherit;
  font-size: clamp(22px, 1.8vw, 28px);
  font-weight: 700;
  line-height: 1.2;
}
.activity-sheet.activity-paper .paper-extra-tasks { list-style-type: disc }
.activity-sheet.activity-paper .paper-extra-tasks li {
  font-size: clamp(20px, 1.7vw, 26px);
  line-height: 1.36;
}
.activity-sheet.activity-paper .paper-extra-tasks li + li {
  margin-block-start: clamp(10px, 1.4dvh, 18px);
}
.activity-sheet.activity-paper .paper-extra-tasks li::marker {
  color: var(--color-ink);
  font-size: 1.2em;
}
@media (max-width: 480px) {
  .activity-sheet.activity-paper .tasks { padding-inline-start: 1.5em }
  .activity-sheet.activity-paper .tasks li { font-size: clamp(22px, 6vw, 26px) }
  .activity-sheet.activity-paper .paper-extra-tasks li { font-size: clamp(20px, 5.2vw, 22px) }
}
</style>
