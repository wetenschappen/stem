<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowRight, PhCheck, PhArrowCounterClockwise } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { fraction, inlineMath, numberLatex } from '../guided/rational.js'
import { labTypes } from './kinds.js'
import NumberLineFigure from './NumberLineFigure.vue'
import { integerLabel, relation, relationNames } from './number-line.js'

defineOptions({ inheritAttrs: false })
const props = defineProps({ tasks: { type: Array, default: () => labTypes['number-line'].defaults.tasks } })
const emit = defineEmits(['update:title', 'focus-heading'])
const root = useId()
const index = ref(0)
const task = computed(() => props.tasks[index.value])
const placement = computed(() => task.value.kind === 'place')
const cursor = ref(task.value.start ?? 0)
const attempt = ref(null)
const solved = ref(false)
const action = ref(null)
const last = computed(() => index.value === props.tasks.length - 1)
const format = tick => numberLatex(fraction(tick, task.value.divisions))
const target = computed(() => inlineMath(format(task.value.target)))
const cursorText = computed(() => inlineMath(format(cursor.value)))
const options = ['<', '=', '>']
const marks = computed(() => placement.value
  ? solved.value ? [{ label: 'P', tick: cursor.value }] : []
  : [{ label: 'A', tick: task.value.a }, { label: 'B', tick: task.value.b, alternate: true }])
const title = computed(() => placement.value ? `Plaats P op ${target.value}.` : 'Vergelijk A met B.')
watch(title, text => emit('update:title', text), { immediate: true })
const description = computed(() => {
  if (placement.value) {
    const [a, b] = fraction(cursor.value, task.value.divisions)
    return `P staat op ${integerLabel(a)}${b === 1 ? '' : `/${b}`}.`
  }
  // De onderlinge ligging is het antwoord: geef ze pas na het antwoorden.
  if (!solved.value) {
    const [min, max] = task.value.domain.map(integerLabel)
    const pieces = task.value.divisions === 1 ? 'een streepje per eenheid' : `${task.value.divisions} gelijke stukken per eenheid`
    return `Getallenas van ${min} tot ${max} met ${pieces}, en de punten A en B.`
  }
  const side = task.value.a < task.value.b ? 'links' : 'rechts'
  return `A ligt ${side} van B op de getallenas.`
})
const hint = computed(() => {
  if (attempt.value === null) return ''
  if (placement.value) {
    if (solved.value) return 'Juist!'
    return attempt.value < task.value.target ? 'Schuif P naar rechts.' : 'Schuif P naar links.'
  }
  if (!solved.value) return 'Nog niet. Welk punt ligt links?'
  const sign = relation(task.value.a, task.value.b)
  const order = sign === '<' ? 'A ligt links van B' : 'B ligt links van A'
  return `${order}: ${inlineMath(`${format(task.value.a)} ${sign} ${format(task.value.b)}`)}.`
})
function move(tick) {
  if (solved.value || tick === cursor.value) return
  cursor.value = tick
  attempt.value = null
}
async function verify(value) {
  if (solved.value) return
  attempt.value = value
  solved.value = placement.value ? value === task.value.target : value === relation(task.value.a, task.value.b)
  if (solved.value && !placement.value) {
    await nextTick()
    action.value?.focus({ preventScroll: true })
  }
}
async function advance() {
  index.value = last.value ? 0 : index.value + 1
  cursor.value = task.value.start ?? 0
  attempt.value = null
  solved.value = false
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="number-line-lab" :data-task="task.kind" :data-solved="solved">
    <div class="number-line-lab__visual">
      <p class="number-line-lab__progress">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <NumberLineFigure :domain="task.domain" :divisions="task.divisions" :marks="marks"
        :cursor="placement && !solved ? cursor : null" :description="description"
        :labelled-by="`${root}-point`" :described-by="`${root}-instructions`" @move="move" />
      <p v-if="placement">
        <span :id="`${root}-point`">Punt P</span>: <MathText :text="cursorText" />
      </p>
      <p v-else-if="solved" class="number-line-lab__pair">
        <MathText :text="inlineMath(`A=${format(task.a)}`)" />
        <MathText :text="inlineMath(`B=${format(task.b)}`)" />
      </p>
    </div>
    <p :id="`${root}-instructions`" class="number-line-lab__status" role="status">
      <MathText v-if="hint" :text="hint" />
      <template v-else-if="placement">Tik of sleep op de as, of gebruik ← →.</template>
      <template v-else>Kies het teken dat tussen A en B past.</template>
    </p>
    <div class="number-line-lab__actions">
      <button v-if="solved || placement" ref="action" type="button" class="btn btn-ghost"
        @click="solved ? advance() : verify(cursor)">
        <template v-if="!solved">Controleer <PhCheck aria-hidden="true" /></template>
        <template v-else-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
        <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
      </button>
      <div v-else class="number-line-lab__choices" role="group" aria-label="Kies het vergelijkingsteken voor A en B">
        <button v-for="option in options" :key="option" type="button" :aria-label="`A is ${relationNames[option]} B`"
          :data-relation="option" :class="{ 'number-line-lab__incorrect': attempt === option }" @click="verify(option)">
          <span aria-hidden="true">{{ option }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.number-line-lab {
  display: grid;
  flex: 1 0 auto;
  align-content: center;
  justify-items: center;
  min-width: 0;
  gap: clamp(4px, 1.4dvh, 18px);
  font-size: clamp(16px, 1.7vw, 26px);
  line-height: 1.2;
  text-align: center;
}
.number-line-lab__visual {
  display: grid;
  justify-items: center;
  gap: clamp(2px, .75dvh, 8px);
  width: min(100%, 68rem);
  min-width: 0;
}
.number-line-lab__progress { font-weight: 650; }
.number-line-lab__pair { display: flex; flex-wrap: wrap; justify-content: center; gap: .3em 1.35em; }
.number-line-lab p { margin: 0; }
.number-line-lab__status { min-height: 1.4em; font-weight: 600; }
.number-line-lab__actions, .number-line-lab__choices { display: flex; gap: 8px; justify-content: center; align-items: center; }
.number-line-lab__actions .btn { min-height: 44px; }
.number-line-lab__choices button {
  min-width: max(44px, 2em);
  min-height: 44px;
  padding: .12em .3em;
  border: 2px solid var(--abc-rule);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 1.35em;
  font-weight: 750;
  line-height: 1;
  cursor: pointer;
}
.number-line-lab__choices button:hover { background: var(--color-digital-soft); }
.number-line-lab__choices .number-line-lab__incorrect { background: var(--color-presentation-soft); border-color: var(--color-presentation); }
</style>
