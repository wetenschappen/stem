<script setup>
import { computed, ref } from 'vue'
import ActivityText from './ActivityText.vue'
import { labComponents } from '../labs/registry.js'
import '../labs/lab-cockpit.css'

const props = defineProps({
  card: { type: Object, required: true },
  icon: { type: [Object, Function], required: true },
})

const heading = ref(null)
defineExpose({ heading })

const baseHeading = computed(() => props.card.heading ?? props.card.title)
const activeHeading = ref(null)
const displayHeading = computed(() => activeHeading.value || baseHeading.value)
const hasPrompt = computed(() => Boolean(props.card?.prompt))

const labComponent = computed(() => {
  const type = props.card?.lab?.type
  return type ? labComponents[type] ?? null : null
})
const labProps = computed(() => {
  const lab = props.card?.lab
  if (!lab || typeof lab !== 'object') return {}
  const { type, ...settings } = lab
  return settings
})
function onTitleChange(title) {
  activeHeading.value = title && title !== baseHeading.value ? title : null
}
</script>

<template>
  <div class="activity-main lab-activity">
    <h1 ref="heading" tabindex="-1" class="activity-title activity-title--with-icon lab-title">
      <component :is="icon" class="activity-icon" aria-hidden="true" focusable="false" />
      <span><ActivityText :text="displayHeading" :emphasis="displayHeading === baseHeading ? (card.headingEmphasis ?? []) : []" tone="ink" /></span>
    </h1>

    <component :is="labComponent" v-if="labComponent" v-bind="labProps"
      :heading="baseHeading" :show-prompt="hasPrompt" @update:title="onTitleChange">
      <template v-if="hasPrompt" #prompt>
        <p class="lab-prompt">
          <ActivityText :text="card.prompt" :emphasis="card.promptEmphasis ?? []" tone="ink" />
        </p>
      </template>
    </component>
    <p v-else class="lab-unavailable" role="alert">Deze labactiviteit is niet beschikbaar.</p>
  </div>
</template>

<style scoped>
.lab-activity {
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1dvh, 10px);
  height: 100%;
  min-height: 0;
  min-width: 0;
}
.lab-activity .activity-title.lab-title {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(6px, 1vw, 12px);
  max-width: none;
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(23px, 2.5vw, 38px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.01em;
  text-wrap: balance;
}
.lab-activity .activity-title.lab-title :deep(.activity-icon) {
  grid-column: 1;
  grid-row: 1;
  width: clamp(22px, 2.4vw, 34px);
  height: clamp(22px, 2.4vw, 34px);
  color: inherit;
}
.lab-unavailable {
  margin: 0;
  padding: clamp(14px, 1.8vw, 22px);
  color: var(--color-presentation);
  background: var(--color-presentation-soft);
  border: 2px solid var(--color-presentation);
  font-size: clamp(20px, 1.8vw, 26px);
  font-weight: 700;
  line-height: 1.4;
}
@media (max-height: 560px), (max-width: 480px) {
  .lab-activity .activity-title.lab-title {
    font-size: clamp(17px, 4.4vw, 24px);
    line-height: 1.12;
  }
  .lab-activity .activity-title.lab-title :deep(.activity-icon) {
    width: 20px;
    height: 20px;
  }
}
@media (max-width: 380px) and (max-height: 460px) {
  .lab-activity { gap: 2px; }
  .lab-activity .activity-title.lab-title {
    font-size: 16px;
    line-height: 1.05;
  }
}
@media (max-width: 480px) and (min-height: 561px) {
  .lab-activity .activity-title.lab-title { font-size: clamp(21px, 5.8vw, 26px); }
  .lab-activity .activity-title.lab-title :deep(.activity-icon) {
    width: 24px;
    height: 24px;
  }
}
/* Bij extreme vergroting of een zeer klein venster blijft alles bereikbaar. */
@media (max-width: 240px), (max-height: 240px) {
  .lab-activity { height: auto; }
}
</style>
