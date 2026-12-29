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
const isFunctionLab = computed(() => props.card?.lab?.type === 'linear-function')
const isStatisticsLab = computed(() => props.card?.lab?.type === 'statistics')
const isTransformationLab = computed(() => props.card?.lab?.type === 'transformations')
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
  <div class="activity-main lab-activity" :class="{
    'lab-activity--function': isFunctionLab,
    'lab-activity--statistics': isStatisticsLab,
    'lab-activity--transformations': isTransformationLab,
  }">
    <h1 ref="heading" tabindex="-1" class="activity-title activity-title--with-icon lab-title">
      <component :is="icon" class="activity-icon" aria-hidden="true" focusable="false" />
      <span><ActivityText :text="displayHeading" :emphasis="displayHeading === baseHeading ? (card.headingEmphasis ?? []) : []" tone="ink" /></span>
    </h1>

    <component :is="labComponent" v-if="labComponent" v-bind="labProps"
      :heading="baseHeading" :show-prompt="hasPrompt" @update:title="onTitleChange"
      @focus-heading="heading?.focus({ preventScroll: true })">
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
/* De stappentabs staan naast de leskop, zodat de grafiek de volledige
   hoogte tussen de kop en de lesnavigatie krijgt. */
.lab-activity:is(.lab-activity--function, .lab-activity--statistics) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: clamp(10px, 1.6vw, 24px);
  row-gap: clamp(4px, 1dvh, 10px);
}
.lab-activity:is(.lab-activity--function, .lab-activity--statistics) > .activity-title {
  grid-column: 1;
  grid-row: 1;
  align-self: center;
}
.lab-activity.lab-activity--function > .function-lab,
.lab-activity.lab-activity--statistics > .statistics-lab { display: contents; }
.lab-activity.lab-activity--function :deep(.lab-cockpit__bar),
.lab-activity.lab-activity--statistics :deep(.lab-steps) {
  grid-column: 2;
  grid-row: 1;
  align-self: start;
  justify-content: flex-end;
}
.lab-activity.lab-activity--function :deep(.lab-cockpit__stage),
.lab-activity.lab-activity--statistics :deep(.statistics-lab__panel) {
  grid-column: 1 / -1;
  grid-row: 2;
  min-height: 0;
}
.lab-activity.lab-activity--transformations {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: clamp(5px, 1.6vw, 24px);
}
.lab-activity--transformations > .activity-title { align-self: center; grid-area: 1 / 1; }
.lab-activity--transformations > .transformation-lab { display: contents; }
.lab-activity--transformations :deep(.lab-steps) { grid-area: 1 / 2; }
.lab-activity--transformations :deep(.transformation-lab__panel) { grid-area: 2 / 1 / auto / -1; }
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
@media (max-height: 560px) {
  .lab-activity .activity-title.lab-title {
    font-size: clamp(17px, 4.4vw, 24px);
    line-height: 1.12;
  }
  .lab-activity .activity-title.lab-title :deep(.activity-icon) {
    width: 20px;
    height: 20px;
  }
}
</style>
