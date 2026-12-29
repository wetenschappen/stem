<script setup>
import { computed, ref } from 'vue'
import { fraction } from '../guided/rational.js'
import { intervalDescription } from './intervals.js'
import { clampTick, integerLabel, lineTicks, tickAt, tickPosition } from './number-line.js'

const props = defineProps({
  domain: { type: Array, required: true },
  divisions: { type: Number, required: true },
  marks: { type: Array, default: () => [] },
  interval: { type: Object, default: null },
  description: { type: String, default: '' },
  cursor: { type: Number, default: null },
  labelledBy: { type: String, default: undefined },
  describedBy: { type: String, default: undefined },
})
const emit = defineEmits(['move'])
const track = ref(null)
const activePointer = ref(null)
const interactive = computed(() => props.cursor !== null)
const ticks = computed(() => lineTicks(props.domain, props.divisions))
const intervalView = computed(() => {
  const interval = props.interval
  if (!interval || typeof interval !== 'object') return null
  const lower = interval.lower ?? null
  const upper = interval.upper ?? null
  if (lower === null && upper === null) return null
  if (lower !== null && upper !== null && lower >= upper) return null
  return {
    lower,
    upper,
    includeLower: lower !== null && Boolean(interval.includeLower),
    includeUpper: upper !== null && Boolean(interval.includeUpper),
  }
})
const accessibleDescription = computed(() => {
  if (props.description) return props.description
  return intervalView.value
    ? intervalDescription(intervalView.value, props.divisions)
    : 'Horizontale getallenas.'
})
const intervalBandStyle = computed(() => {
  const interval = intervalView.value
  if (!interval) return null
  const left = interval.lower === null
    ? 'calc(-.5em)'
    : `${100 * tickPosition(interval.lower, props.domain, props.divisions)}%`
  const right = interval.upper === null
    ? 'calc(-.5em)'
    : `${100 * (1 - tickPosition(interval.upper, props.domain, props.divisions))}%`
  return { left, right }
})
const valueText = computed(() => {
  const [a, b] = fraction(props.cursor, props.divisions)
  return b === 1 ? integerLabel(a) : `${integerLabel(a)}/${b}`
})
const positionStyle = tick => ({ left: `${100 * tickPosition(tick, props.domain, props.divisions)}%` })
const move = tick => emit('move', clampTick(tick, props.domain, props.divisions))
function pointerPosition(event) {
  const { left, width } = track.value.getBoundingClientRect()
  if (width > 0) emit('move', tickAt((event.clientX - left) / width, props.domain, props.divisions))
}
function startPointer(event) {
  if (!interactive.value || !event.isPrimary || event.button !== 0) return
  const target = event.currentTarget
  target.focus({ preventScroll: true })
  target.setPointerCapture(event.pointerId)
  activePointer.value = event.pointerId
  pointerPosition(event)
}
function movePointer(event) {
  if (interactive.value && activePointer.value === event.pointerId) pointerPosition(event)
}
function endPointer(event) {
  if (activePointer.value === event.pointerId) activePointer.value = null
}
function onKey(event) {
  if (!interactive.value) return
  const min = ticks.value[0]
  const max = ticks.value.at(-1)
  const positions = { ArrowLeft: props.cursor - 1, ArrowDown: props.cursor - 1, ArrowRight: props.cursor + 1, ArrowUp: props.cursor + 1, Home: min, End: max }
  if (!Object.hasOwn(positions, event.key)) return
  event.preventDefault()
  move(positions[event.key])
}
</script>

<template>
  <div class="number-line-figure"
    :class="{ 'number-line-figure--interactive': interactive, 'number-line-figure--interval': intervalView }"
    :role="interactive ? 'slider' : 'img'" :tabindex="interactive ? 0 : undefined"
    :aria-label="interactive ? undefined : accessibleDescription" :aria-labelledby="interactive ? labelledBy : undefined"
    :aria-describedby="interactive ? describedBy : undefined"
    :aria-valuemin="interactive ? domain[0] : undefined" :aria-valuemax="interactive ? domain[1] : undefined"
    :aria-valuenow="interactive ? cursor / divisions : undefined" :aria-valuetext="interactive ? valueText : undefined"
    @keydown="onKey" @pointerdown="startPointer" @pointermove="movePointer" @pointerup="endPointer"
    @pointercancel="endPointer" @lostpointercapture="endPointer">
    <div ref="track" class="number-line-track" aria-hidden="true">
      <span class="number-line-axis"></span>
      <template v-if="intervalView">
        <span class="number-line-interval" :style="intervalBandStyle"></span>
        <span v-if="intervalView.lower === null" class="number-line-interval__arrow"
          data-side="left"></span>
        <span v-if="intervalView.upper === null" class="number-line-interval__arrow"
          data-side="right"></span>
      </template>
      <span v-for="tick in ticks" :key="tick" class="number-line-tick" :data-tick="tick"
        :class="{ 'number-line-tick--unit': tick % divisions === 0, 'number-line-tick--zero': tick === 0 }"
        :style="positionStyle(tick)">
        <span v-if="tick % divisions === 0" class="number-line-unit">{{ integerLabel(tick / divisions) }}</span>
      </span>
      <template v-if="intervalView">
        <span v-if="intervalView.lower !== null" class="number-line-interval__endpoint"
          :class="intervalView.includeLower ? 'number-line-interval__endpoint--closed' : 'number-line-interval__endpoint--open'"
          data-boundary="lower" :data-tick="intervalView.lower"
          :data-closed="intervalView.includeLower ? 'true' : 'false'"
          :style="positionStyle(intervalView.lower)"></span>
        <span v-if="intervalView.upper !== null" class="number-line-interval__endpoint"
          :class="intervalView.includeUpper ? 'number-line-interval__endpoint--closed' : 'number-line-interval__endpoint--open'"
          data-boundary="upper" :data-tick="intervalView.upper"
          :data-closed="intervalView.includeUpper ? 'true' : 'false'"
          :style="positionStyle(intervalView.upper)"></span>
      </template>
      <span v-for="mark in marks" :key="mark.label" class="number-line-point" :class="{ 'number-line-point--alternate': mark.alternate }"
        :data-point="mark.label" :data-position="mark.tick" :style="positionStyle(mark.tick)"><span>{{ mark.label }}</span></span>
      <span v-if="interactive" class="number-line-point" data-point="P" :data-position="cursor"
        :style="positionStyle(cursor)"><span>P</span></span>
    </div>
  </div>
</template>

<style scoped>
.number-line-figure {
  --number-line-ink: var(--color-ink);
  --number-line-point: var(--color-digital);
  --number-line-interval: var(--number-line-point);
  --number-line-paper: var(--color-paper, #fff);
  --number-line-stroke: 2px;
  --number-line-axis-y: 1.65em;
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  height: 3.2em;
  color: var(--number-line-ink);
  font-size: clamp(18px, 2.6vw, 40px);
  line-height: 1;
  user-select: none;
}
.number-line-figure--interactive { cursor: ew-resize; }
.number-line-figure--interactive:focus-visible { outline: 3px solid currentColor; outline-offset: -3px; }
.number-line-track { position: absolute; inset: 0 .95em; pointer-events: none; }
.number-line-axis {
  position: absolute;
  top: var(--number-line-axis-y);
  inset-inline: -.5em;
  border-top: var(--number-line-stroke) solid currentColor;
  transform: translateY(-50%);
}
.number-line-axis::before, .number-line-axis::after {
  position: absolute;
  top: calc(var(--number-line-stroke) / -2);
  width: .3em;
  height: .3em;
  border: solid currentColor;
  border-width: var(--number-line-stroke) var(--number-line-stroke) 0 0;
  content: '';
}
.number-line-axis::before { left: 0; transform: translateY(-50%) rotate(-135deg); }
.number-line-axis::after { right: 0; transform: translateY(-50%) rotate(45deg); }
.number-line-interval {
  position: absolute;
  top: var(--number-line-axis-y);
  height: max(5px, .16em);
  border-radius: 999px;
  background: var(--number-line-interval);
  transform: translateY(-50%);
}
.number-line-interval__arrow {
  position: absolute;
  top: var(--number-line-axis-y);
  width: 0;
  height: 0;
  border-top: max(5px, .23em) solid transparent;
  border-bottom: max(5px, .23em) solid transparent;
  transform: translateY(-50%);
}
.number-line-interval__arrow[data-side='left'] {
  left: -.72em;
  border-right: max(7px, .32em) solid var(--number-line-interval);
}
.number-line-interval__arrow[data-side='right'] {
  right: -.72em;
  border-left: max(7px, .32em) solid var(--number-line-interval);
}
.number-line-interval__endpoint {
  position: absolute;
  top: var(--number-line-axis-y);
  box-sizing: border-box;
  width: max(10px, .5em);
  height: max(10px, .5em);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.number-line-interval__endpoint--open {
  border: max(2px, .06em) solid var(--number-line-interval);
  background: var(--number-line-paper);
}
.number-line-interval__endpoint--closed {
  border: 1px solid var(--number-line-paper);
  background: var(--number-line-interval);
}
.number-line-tick {
  position: absolute;
  top: var(--number-line-axis-y);
  width: var(--number-line-stroke);
  height: .28em;
  background: currentColor;
  transform: translate(-50%, -50%);
}
.number-line-tick--unit { height: .55em; }
.number-line-tick--zero { width: calc(var(--number-line-stroke) + 1px); }
.number-line-unit {
  position: absolute;
  top: calc(100% + .16em);
  left: 50%;
  transform: translateX(-50%);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.number-line-point {
  position: absolute;
  top: var(--number-line-axis-y);
  display: grid;
  justify-items: center;
  width: max(8px, .41em);
  aspect-ratio: 1;
  color: var(--number-line-point);
  background: currentColor;
  border: 1px solid var(--number-line-paper);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.number-line-point--alternate { color: var(--number-line-ink); border-radius: 0; }
.number-line-point span { position: absolute; bottom: calc(100% + .22em); font-weight: 800; }
</style>
