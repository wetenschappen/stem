<script setup>
import { computed, useId } from 'vue'
import { validateGasVolume } from './gas-volume.js'

const props = defineProps({
  beforeVolume: { type: String, required: true },
  afterVolume: { type: String, required: true },
  warmer: { type: Boolean, default: false },
  showTemperatureLabel: { type: Boolean, default: true },
})
const id = `gas-volume-${useId()}`
const captionId = `${id}-caption`
const validation = computed(() => validateGasVolume(props.beforeVolume, props.afterVolume))
const description = computed(() => {
  const temperature = props.showTemperatureLabel
    ? props.warmer ? 'Tijdens de verandering warmt het gas op.' : 'De temperatuur blijft gelijk.'
    : props.warmer ? 'Boven de na-toestand staan drie golvende lijnen.' : 'Er staan geen golvende lijnen boven de cilinders.'
  return `Twee even brede cilinders met elk acht deeltjes. Het gasvolume gaat van ${props.beforeVolume} naar ${props.afterVolume}. ${temperature} De druk wordt niet afgebeeld.`
})

const beforeParticles = [
  [100, 71], [180, 67], [151, 100], [97, 122],
  [193, 140], [129, 155], [166, 186], [89, 203],
]
const afterParticles = [
  [323, 151], [397, 148], [360, 167], [426, 178],
  [333, 187], [386, 200], [352, 208], [414, 211],
]
</script>

<template>
  <figure v-if="validation.valid" class="volume-comparison" :aria-labelledby="captionId">
    <svg class="volume-comparison__drawing" viewBox="0 0 520 244" aria-hidden="true" focusable="false">
      <g class="volume-comparison__vessel">
        <rect x="74" y="48" width="142" height="176" />
        <path d="M74 48V224H216V48" />
        <path d="M67 48H223" class="volume-comparison__piston" />
        <circle v-for="([x, y], index) in beforeParticles" :key="`before-${index}`" :cx="x" :cy="y" r="7" class="volume-comparison__particle" />
      </g>
      <g class="volume-comparison__vessel">
        <rect x="300" y="136" width="142" height="88" />
        <path d="M300 136V224H442V136" />
        <path d="M293 136H449" class="volume-comparison__piston" />
        <circle v-for="([x, y], index) in afterParticles" :key="`after-${index}`" :cx="x" :cy="y" r="7" class="volume-comparison__particle" />
      </g>
      <g v-if="warmer" class="volume-comparison__heat" aria-hidden="true">
        <path d="M342 126c-8-7 8-12 0-19s8-12 0-19" />
        <path d="M371 126c-8-7 8-12 0-19s8-12 0-19" />
        <path d="M400 126c-8-7 8-12 0-19s8-12 0-19" />
      </g>
    </svg>

    <figcaption :id="captionId" class="volume-comparison__caption">
      <span class="volume-comparison__sr-only">{{ description }}</span>
      <span class="volume-comparison__states" aria-hidden="true">
        <span class="volume-comparison__state"><b>Vóór</b><strong>{{ beforeVolume }}</strong></span>
        <span class="volume-comparison__arrow">→</span>
        <span class="volume-comparison__state"><b>Na</b><strong>{{ afterVolume }}</strong></span>
      </span>
      <span class="volume-comparison__notes" aria-hidden="true">
        <span>Evenveel deeltjes</span>
        <span v-if="showTemperatureLabel">{{ warmer ? 'Gas warmt op' : 'Temperatuur gelijk' }}</span>
      </span>
    </figcaption>
  </figure>
  <p v-else class="volume-comparison volume-comparison--warning" role="alert">{{ validation.message }}</p>
</template>

<style scoped>
.volume-comparison {
  width: min(100%, 34rem);
  min-width: 0;
  margin: 0;
  align-self: center;
}
.volume-comparison--warning {
  padding: clamp(14px, 1.8vw, 22px);
  color: var(--color-presentation);
  background: var(--color-presentation-soft);
  border: 2px solid var(--color-presentation);
  border-radius: var(--radius-card);
  font-size: clamp(18px, 1.5vw, 22px);
  font-weight: 600;
  line-height: 1.4;
}
.volume-comparison__drawing {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.volume-comparison__vessel rect {
  fill: var(--color-digital-soft);
}
.volume-comparison__vessel path:not(.volume-comparison__piston) {
  fill: none;
  stroke: var(--abc-marker);
  stroke-width: 4;
  stroke-linejoin: round;
}
.volume-comparison__piston {
  fill: none;
  stroke: var(--abc-marker);
  stroke-width: 8;
  stroke-linecap: square;
}
.volume-comparison__particle {
  fill: var(--color-digital);
}
.volume-comparison__heat path {
  fill: none;
  stroke: var(--color-action);
  stroke-width: 4;
  stroke-linecap: round;
}
.volume-comparison__caption {
  display: grid;
  gap: clamp(4px, .6vh, 8px);
  margin-block-start: 4px;
  color: var(--color-ink);
  text-align: center;
}
.volume-comparison__states {
  display: grid;
  grid-template-columns: 74fr 142fr 84fr 142fr 78fr;
  align-items: center;
  width: 100%;
  margin-inline: auto;
}
.volume-comparison__state {
  display: grid;
  justify-items: center;
  gap: 1px;
  line-height: 1.1;
}
.volume-comparison__state:first-child { grid-column: 2 }
.volume-comparison__state:last-child { grid-column: 4 }
.volume-comparison__state b {
  font-size: clamp(18px, 1.6vw, 24px);
  font-weight: 700;
}
.volume-comparison__state strong {
  color: var(--color-digital);
  font-size: clamp(20px, 2.2vw, 34px);
  font-weight: 800;
  white-space: nowrap;
}
.volume-comparison__arrow {
  grid-column: 3;
  grid-row: 1;
  color: var(--abc-marker);
  font-size: clamp(20px, 1.8vw, 28px);
  font-weight: 700;
  text-align: center;
}
.volume-comparison__notes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px clamp(12px, 1.8vw, 20px);
  color: var(--color-ink-soft);
  font-size: clamp(16px, 1.3vw, 20px);
  font-weight: 600;
  line-height: 1.3;
}
.volume-comparison__notes span + span::before {
  margin-inline-end: clamp(12px, 1.8vw, 20px);
  color: var(--color-ink);
  content: '·';
}
.volume-comparison__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 760px) {
  .volume-comparison { width: min(100%, 31rem); justify-self: center }
  .volume-comparison__drawing { max-height: 230px }
}
</style>
