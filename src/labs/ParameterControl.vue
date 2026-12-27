<script setup>
import { computed } from 'vue'
import { clamp, formatDecimal } from './plot.js'

const props = defineProps({
  id: { type: String, required: true },
  symbol: { type: String, required: true },
  name: { type: String, required: true },
  modelValue: { type: Number, required: true },
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  step: { type: Number, default: 1 },
  unit: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

const formattedValue = computed(() => {
  const text = formatDecimal(props.modelValue)
  return props.unit ? `${text} ${props.unit}` : text
})
const atMin = computed(() => props.modelValue <= props.min + 1e-9)
const atMax = computed(() => props.modelValue >= props.max - 1e-9)
const valueText = computed(() => `${props.symbol} = ${formattedValue.value}`)
const inputLabel = computed(() => `${props.symbol}: ${props.name}`)

function round(value) {
  const size = Math.abs(Number(props.step)) || 1
  const decimals = Math.max(0, Math.min(10, (String(size).split('.')[1] ?? '').length))
  return Number(value.toFixed(decimals))
}

function emitValue(value) {
  if (!Number.isFinite(value)) return
  emit('update:modelValue', clamp(round(value), props.min, props.max))
}

function decrease() {
  if (atMin.value) return
  emitValue(props.modelValue - props.step)
}

function increase() {
  if (atMax.value) return
  emitValue(props.modelValue + props.step)
}

function onInput(event) {
  emitValue(Number(event.target.value))
}
</script>

<template>
  <div class="parameter-control" :data-parameter="symbol">
    <div class="parameter-control__readout">
      <span class="parameter-control__value">{{ valueText }}</span>
      <span class="parameter-control__name">{{ name }}</span>
    </div>
    <div class="parameter-control__controls">
      <button type="button" class="parameter-control__button"
        :aria-label="`${symbol} kleiner`" :disabled="atMin" @click="decrease">−</button>
      <input :id="id" class="parameter-control__range" type="range"
        :min="min" :max="max" :step="step" :value="modelValue"
        :aria-label="inputLabel" :aria-valuetext="valueText"
        @input="onInput" />
      <button type="button" class="parameter-control__button"
        :aria-label="`${symbol} groter`" :disabled="atMax" @click="increase">+</button>
    </div>
  </div>
</template>

<style scoped>
.parameter-control {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.parameter-control__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  min-width: 0;
}
.parameter-control__value {
  color: var(--color-ink);
  font-size: clamp(26px, 2.6vw, 40px);
  font-weight: 800;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.parameter-control__name {
  color: var(--color-ink-soft);
  font-size: clamp(18px, 1.5vw, 23px);
  font-weight: 600;
  line-height: 1.3;
}
.parameter-control__controls {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(8px, 1vw, 14px);
  min-width: 0;
}
.parameter-control__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  color: var(--color-panel);
  background: var(--color-digital);
  border: 2px solid var(--color-digital);
  border-radius: 0;
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
}
.parameter-control__button:disabled {
  color: var(--color-ink-soft);
  background: var(--color-panel-muted);
  border-color: var(--color-line);
  cursor: not-allowed;
}
.parameter-control__button:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 3px;
}
.parameter-control__range {
  width: 100%;
  min-width: 0;
  height: 44px;
  margin: 0;
  accent-color: var(--color-digital);
  cursor: pointer;
  touch-action: manipulation;
}
.parameter-control__range:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 3px;
}
@media (max-height: 560px), (max-width: 480px) {
  .parameter-control { gap: 2px; }
  .parameter-control__readout { gap: 0 8px; }
  .parameter-control__value {
    font-size: clamp(18px, 3vw, 19px);
    line-height: 1.1;
  }
  .parameter-control__name {
    font-size: clamp(11px, 3.2vw, 13px);
    line-height: 1.1;
  }
  .parameter-control__controls { gap: 3px; }
  .parameter-control__button {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    font-size: 24px;
  }
  .parameter-control__range { height: 44px; min-width: 0; }
}
@media (max-width: 480px) and (min-height: 561px) {
  .parameter-control__value { font-size: 22px; }
}
/* Uiterst smalle en korte telefoon: houd de symbolen zichtbaar en de namen
   beschikbaar voor schermlezers; de formule en de knoppen dragen de betekenis. */
@media (max-width: 360px) and (max-height: 460px) {
  .parameter-control { gap: 1px; }
  .parameter-control__value {
    font-size: 17px;
    line-height: 1;
  }
  .parameter-control__controls { gap: 2px; }
  .parameter-control__name {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
}
</style>
