<script setup>
import { computed } from 'vue'
import { dotPlotDescription, dotPlotLayout } from './statistics.js'
import { formatDecimal } from './plot.js'

const props = defineProps({
  values: { type: Array, required: true },
  domain: { type: Array, required: true },
  axisLabel: { type: String, required: true },
  highlightIndex: { type: Number, default: -1 },
  showValues: { type: Boolean, default: false },
})

const layout = computed(() => dotPlotLayout(props.values, props.domain))
const series = computed(() => [...props.values].sort((a, b) => a - b).map(value => formatDecimal(value)).join('; '))
const accessibleDescription = computed(() => dotPlotDescription(props.values, props.domain, props.axisLabel))
</script>

<template>
  <figure class="dot-plot">
    <figcaption class="dot-plot__caption">{{ axisLabel }}</figcaption>
    <div class="dot-plot__chart" role="img" :aria-label="accessibleDescription">
      <div class="dot-plot__points" :style="{ '--rows': layout.rows }" aria-hidden="true">
        <span v-for="point in layout.points" :key="point.index" class="dot-plot__point"
          :class="{ 'dot-plot__point--edited': point.index === highlightIndex }" :data-value="point.value"
          :style="{ '--position': `${point.position}%`, '--row': point.row }" />
      </div>
      <div class="dot-plot__ticks" aria-hidden="true">
        <span v-for="position in layout.minorTicks" :key="`minor-${position}`" class="dot-plot__minor"
          :style="{ '--position': `${position}%` }" />
        <span v-for="tick in layout.ticks" :key="tick.position" class="dot-plot__tick"
          :style="{ '--position': `${tick.position}%` }">{{ formatDecimal(tick.value) }}</span>
      </div>
    </div>
    <p v-if="showValues" class="dot-plot__values" aria-hidden="true"><strong>Waarden:</strong> {{ series }}</p>
  </figure>
</template>

<style scoped>
.dot-plot {
  --dot-size: clamp(7px, 3.3cqi, 22px);
  --dot-pitch: calc(var(--dot-size) + 4px);
  width: 100%;
  min-width: 0;
  margin: 0;
  container-type: inline-size;
  color: var(--color-ink);
  font-size: clamp(15px, 1.5vw, 24px);
  line-height: 1.25;
}
.dot-plot__caption { font-weight: 750; }
.dot-plot__chart { padding: .14em 1.55em 0; }
.dot-plot__points {
  position: relative;
  height: calc(var(--rows) * var(--dot-pitch) + .5em);
  border-bottom: 2px solid currentColor;
}
.dot-plot__point {
  position: absolute;
  left: var(--position);
  bottom: calc(.22em + var(--row) * var(--dot-pitch));
  width: var(--dot-size);
  height: var(--dot-size);
  border-radius: 50%;
  background: var(--color-digital);
  transform: translateX(-50%);
}
.dot-plot__point--edited {
  /* Afwijkende vorm én kleur: de gekozen meting blijft herkenbaar. */
  border-radius: 0;
  background: var(--color-ink);
  transform: translateX(-50%) rotate(45deg) scale(.8);
}
.dot-plot__ticks { position: relative; height: 1.65em; }
.dot-plot__tick {
  position: absolute;
  left: var(--position);
  padding-top: .35em;
  transform: translateX(-50%);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dot-plot__minor {
  position: absolute;
  inset-block-start: 0;
  left: var(--position);
  height: .17em;
  border-inline-start: 1px solid currentColor;
}
.dot-plot__tick::before {
  position: absolute;
  top: 0;
  left: calc(50% - .5px);
  width: 1px;
  height: .3em;
  background: currentColor;
  content: '';
}
.dot-plot__values { margin: .15em 0 0; }
</style>
