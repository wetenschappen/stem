<script setup>
import { computed, nextTick, ref, useId } from 'vue'
import LabSteps from './LabSteps.vue'
import TriangleFigure from './TriangleFigure.vue'
import { formatDecimal } from './plot.js'
import { labTypes } from './kinds.js'
import { pointDirections, segmentLength, signedDoubleArea, snapPoint, transformPoint } from './transformations.js'

defineOptions({ inheritAttrs: false })
const props = defineProps({
  grid: { type: Array, default: () => labTypes.transformations.defaults.grid },
  points: { type: Array, default: () => labTypes.transformations.defaults.points },
  limits: { type: Object, default: () => labTypes.transformations.defaults.limits },
  rules: { type: Array, default: () => labTypes.transformations.defaults.rules },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])
const prefix = useId()
const labels = { reflection: 'Spiegel', translation: 'Schuif', rotation: 'Draai', 'point-reflection': 'Punt' }
const steps = computed(() => props.rules.map(rule => ({ id: rule.kind, label: labels[rule.kind] })))
const active = ref(props.rules[0].kind)
const activeRule = computed(() => props.rules.find(rule => rule.kind === active.value))
const point = ref([...props.points[0]])
const triangle = computed(() => [point.value, ...props.points.slice(1)])
const imagePoint = computed(() => transformPoint(point.value, activeRule.value))
const samePoint = (a, b) => a[0] === b[0] && a[1] === b[1]

// Eerst voorspellen wat behouden blijft, daarna pas testen door A te verplaatsen.
const predictions = ref({})
const prediction = computed(() => predictions.value[active.value] ?? null)
const testing = computed(() => prediction.value !== null)
const options = [
  'De lengte en de omloopzin.',
  'Alleen de lengte.',
  'Alleen de omloopzin.',
  'Geen van beide.',
]
const image = computed(() => triangle.value.map(vertex => transformPoint(vertex, activeRule.value)))
const lengthKept = computed(() =>
  Math.abs(segmentLength(point.value, props.points[1]) - segmentLength(image.value[0], image.value[1])) < 1e-9)
const orientationKept = computed(() =>
  Math.sign(signedDoubleArea(image.value)) === Math.sign(signedDoubleArea(triangle.value)))
const expected = computed(() =>
  lengthKept.value && orientationKept.value ? 0
    : lengthKept.value ? 1
      : orientationKept.value ? 2 : 3)
const feedback = computed(() => {
  if (!testing.value) return ''
  const verdict = prediction.value === expected.value ? 'Juist!' : 'Niet juist.'
  const length = lengthKept.value ? 'De lengte van AB blijft gelijk' : 'De lengte van AB verandert'
  const orientation = orientationKept.value ? 'de omloopzin blijft gelijk' : 'de omloopzin keert om'
  return `${verdict} ${length}; ${orientation}.`
})
async function choose(index) {
  if (testing.value) return
  predictions.value = { ...predictions.value, [active.value]: index }
  await nextTick()
  emit('focus-heading')
}

function move(requested) {
  if (!testing.value) return
  const position = snapPoint(requested, props.limits)
  if (!samePoint(position, point.value)) point.value = position
}
const shifted = offset => point.value.map((value, i) => value + offset[i])
const atLimit = offset => samePoint(snapPoint(shifted(offset), props.limits), point.value)
const coordinates = ([x, y]) => `${x}; ${y}`
const positionText = computed(() => `A ligt op (${coordinates(point.value)}), A′ op (${coordinates(imagePoint.value)}).`)
const description = computed(() => `Driehoek ABC en het beeld A′B′C′ op een rooster. ${positionText.value}`)
const distance = computed(() => {
  const axis = activeRule.value.axis === 'vertical' ? 0 : 1
  return Math.abs(point.value[axis] - activeRule.value.at)
})
const centerDistance = computed(() => {
  const center = activeRule.value.center
  if (!Array.isArray(center)) return ''
  const value = segmentLength(point.value, center)
  const rounded = formatDecimal(value)
  return Number.isInteger(value) ? rounded : `≈ ${rounded}`
})
const length = computed(() => {
  const value = segmentLength(point.value, props.points[1])
  const rounded = formatDecimal(value)
  return Number.isInteger(value) ? rounded : `≈ ${rounded}`
})
const lengthUnit = computed(() => length.value === '1' ? 'vakje' : 'vakjes')
const translation = computed(() => {
  const [x, y] = activeRule.value.vector ?? [0, 0]
  const directions = [
    { step: x, arrow: x < 0 ? '←' : '→', name: x < 0 ? 'links' : 'rechts' },
    { step: y, arrow: y < 0 ? '↓' : '↑', name: y < 0 ? 'omlaag' : 'omhoog' },
  ].filter(({ step }) => step !== 0)
  return {
    spoken: directions.map(({ step, name }) => `${Math.abs(step)} ${name}`).join(', '),
    compact: directions.map(({ step, arrow }) => `${Math.abs(step)} ${arrow}`).join(' · '),
  }
})
</script>

<template>
  <div class="transformation-lab">
    <LabSteps v-model="active" :steps="steps" :id-prefix="prefix" label="Kies een transformatie" />

    <div v-for="step in steps" v-show="step.id === active" :key="step.id"
      :id="`${prefix}-panel-${step.id}`" role="tabpanel" :aria-labelledby="`${prefix}-tab-${step.id}`"
      class="transformation-lab__panel" :data-phase="testing ? 'test' : 'predict'">
      <template v-if="step.id === active">
        <TriangleFigure :grid="grid" :points="triangle" :rule="activeRule" :description="description"
          :movable="testing" show-guide @move="move" />

        <div class="transformation-lab__work">
          <template v-if="!testing">
            <slot v-if="showPrompt" name="prompt" />
            <p :id="`${prefix}-${step.id}-question`" class="transformation-lab__question">
              Wat blijft gelijk tussen ABC en A′B′C′?
            </p>
            <div class="transformation-lab__choices" role="group" :aria-labelledby="`${prefix}-${step.id}-question`">
              <button v-for="(option, i) in options" :key="option" type="button" class="btn btn-ghost"
                :data-prediction="i" @click="choose(i)">{{ option }}</button>
            </div>
          </template>
          <template v-else>
            <p class="transformation-lab__feedback" role="status">{{ feedback }}</p>
            <div class="transformation-lab__controls" role="group" aria-label="Verplaats punt A zonder slepen">
              <button v-for="direction in pointDirections" :key="direction.key" type="button"
                :aria-label="`Punt A ${direction.label.toLowerCase()}`" :aria-disabled="atLimit(direction.offset)" :data-move="direction.key"
                @click="move(shifted(direction.offset))"><span aria-hidden="true">{{ direction.icon }}</span></button>
              <button type="button" aria-label="Zet punt A terug" :aria-disabled="samePoint(points[0], point)"
                @click="move(points[0])"><span aria-hidden="true">↺</span></button>
            </div>
            <p class="transformation-lab__observation" role="status">
              <span class="sr-only">{{ positionText }} </span>
              <template v-if="active === 'reflection'">A en A′ liggen elk <strong>{{ distance }}</strong> {{ distance === 1 ? 'vakje' : 'vakjes' }} van <i>s</i>. AB en A′B′: <strong>{{ length }}</strong> {{ lengthUnit }}.</template>
              <template v-else-if="active === 'rotation'">
                A en A′ liggen elk <strong>{{ centerDistance }}</strong> vakjes van <i>M</i>. De draaihoek is <strong>{{ activeRule.angle }}°</strong> in tegenwijzerzin (tegen de klok). AB en A′B′: <strong>{{ length }}</strong> {{ lengthUnit }}.
              </template>
              <template v-else-if="active === 'point-reflection'">
                <i>M</i> is het midden van AA′: A en A′ liggen elk <strong>{{ centerDistance }}</strong> vakjes van <i>M</i>. AB en A′B′: <strong>{{ length }}</strong> {{ lengthUnit }}.
              </template>
              <template v-else>
                <span class="sr-only">{{ translation.spoken }}.</span>
                <span aria-hidden="true">{{ translation.compact }} ·</span> <span>AB en A′B′: <strong>{{ length }}</strong> {{ lengthUnit }}.</span>
              </template>
            </p>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.transformation-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-rows: auto 1fr;
  gap: clamp(4px, 1dvh, 12px);
  min-width: 0;
}
.transformation-lab__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(216px, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(10px, 3vw, 36px);
  min-width: 0;
}
.transformation-lab__work { display: grid; gap: clamp(4px, 1.1dvh, 12px); }
.transformation-lab__question {
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(17px, 1.8vw, 26px);
  font-weight: 700;
  line-height: 1.2;
}
.transformation-lab__choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 6px; }
.transformation-lab__choices .btn {
  min-height: 44px;
  padding: 4px 8px 8px;
  justify-content: flex-start;
  font-size: clamp(13px, 1.35vw, 19px);
  line-height: 1.12;
  text-align: start;
}
.transformation-lab__feedback {
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 24px);
  font-weight: 650;
  line-height: 1.24;
}
.transformation-lab__controls { display: flex; flex-wrap: wrap; gap: 5px; }
.transformation-lab__controls button {
  min-width: 44px;
  min-height: 44px;
  padding: 1px 5px;
  color: var(--color-ink);
  background: transparent;
  border: 2px solid var(--abc-rule);
  font: inherit;
  font-size: clamp(18px, 2.2vw, 28px);
  font-weight: 750;
  line-height: 1;
  cursor: pointer;
}
.transformation-lab__controls button[aria-disabled='true'] { border-style: dashed; cursor: default; }
.transformation-lab__controls button:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.transformation-lab__controls button:focus-visible { outline: 3px solid var(--color-ink); outline-offset: -5px; }
.transformation-lab__observation {
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 24px);
  line-height: 1.24;
  font-variant-numeric: tabular-nums;
}
.transformation-lab__observation span { display: inline-block; }
</style>
