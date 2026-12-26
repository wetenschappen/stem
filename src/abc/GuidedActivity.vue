<script setup>
import { computed, ref } from 'vue'
import { PhArrowRight } from '@phosphor-icons/vue'
import ActivityText from './ActivityText.vue'

const props = defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
})

const heading = ref(null)
defineExpose({ heading })

const pathUrl = computed(() => new URL(import.meta.env.BASE_URL + props.card.path, window.location.origin).href)
const copied = ref('')

async function copyPath() {
  const url = pathUrl.value
  try {
    await navigator.clipboard.writeText(url)
    if (url === pathUrl.value) copied.value = 'Leerlinglink gekopieerd.'
  } catch {
    if (url === pathUrl.value) copied.value = 'Kopiëren lukte niet. Kopieer het adres bij de link hierboven.'
  }
}
</script>

<template>
  <div class="activity-main">
    <h1 ref="heading" tabindex="-1" class="activity-title">
      <span><ActivityText :text="card.heading ?? card.title" :emphasis="card.headingEmphasis ?? []" tone="digital" /></span>
    </h1>
    <div class="activity-copy guided-layout">
      <div class="activity-with-icon guided-reading">
        <component :is="icon" class="activity-icon" aria-hidden="true" focusable="false" />
        <p class="path-prompt"><ActivityText :text="card.prompt" :emphasis="card.promptEmphasis ?? []" /></p>
      </div>
      <section class="guided-launch" aria-labelledby="guided-launch-title">
        <h2 id="guided-launch-title">Open of deel het leerpad</h2>
        <div class="actions">
          <a class="btn btn-primary" :href="pathUrl" target="_blank" rel="noopener noreferrer">Open leerpad (nieuw tabblad) <PhArrowRight aria-hidden="true" /></a>
          <button class="btn btn-ghost" @click="copyPath">Kopieer leerlinglink</button>
        </div>
        <p class="path-address">{{ pathUrl.slice(0, -card.path.length) }}<wbr>{{ card.path }}</p>
        <p role="status">{{ copied }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.actions { display:flex; align-items:center; gap:12px }
/* Het leerpad blijft één leerlingopdracht met een afzonderlijke startgroep. */
.activity-sheet.activity-guided .guided-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(300px, .95fr);
  align-items: start;
  gap: clamp(24px, 4.5vw, 68px);
  width: 100%;
}
.activity-sheet.activity-guided .guided-reading { align-items: start; min-width: 0 }
.activity-sheet.activity-guided .path-prompt {
  max-width: 50ch;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(24px, 2.1vw, 30px);
  font-weight: 600;
  line-height: 1.42;
  white-space: pre-line;
  text-wrap: pretty;
}
.activity-sheet.activity-guided .guided-launch {
  min-width: 0;
  padding-inline-start: clamp(20px, 2.4vw, 36px);
  border-inline-start: 4px solid var(--color-digital);
}
.activity-sheet.activity-guided .guided-launch h2 {
  max-width: 28ch;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(24px, 2.1vw, 30px);
  font-weight: 700;
  line-height: 1.25;
  text-wrap: balance;
}
.activity-sheet.activity-guided .guided-launch .actions {
  display: grid;
  justify-items: start;
  gap: 8px;
  margin-block: 16px 12px;
}
.activity-sheet.activity-guided .guided-launch .btn {
  width: min(100%, 28rem);
  min-height: 58px;
  justify-content: space-between;
  text-align: start;
}
.activity-sheet.activity-guided .path-address {
  max-width: 40ch;
  margin-block: 8px;
  color: var(--color-ink);
  font: 600 clamp(20px, 1.9vw, 26px)/1.45 'IBM Plex Mono', monospace;
  overflow-wrap: anywhere;
  user-select: text;
}
.activity-sheet.activity-guided .guided-launch [role='status']:not(:empty) { margin-block-start: 8px; font-weight: 700 }
@media (max-width: 900px) {
  .activity-sheet.activity-guided .guided-layout { grid-template-columns: minmax(0, 1fr); gap: clamp(20px, 3dvh, 32px) }
  .activity-sheet.activity-guided .guided-launch {
    padding: clamp(18px, 3vw, 28px) 0 0;
    border-inline-start: 0;
    border-block-start: 4px solid var(--color-digital);
  }
}
@media (max-width: 480px) {
  .activity-sheet.activity-guided .guided-launch .btn { width: 100% }
}
</style>
