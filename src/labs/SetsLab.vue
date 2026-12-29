<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import { PhArrowCounterClockwise, PhArrowRight, PhCheck, PhX } from '@phosphor-icons/vue'
import MathText from '../guided/MathText.vue'
import { labTypes } from './kinds.js'
import {
  checkMembership, checkNumber, checkSetInput, formatSet, membership, subsetResult,
  treeCombinations, treeCount,
} from './sets.js'
import VennFigure from './VennFigure.vue'

// Eén opgave tegelijk: de leerling bepaalt eerst op papier het antwoord en
// controleert daarna. Membership- en subset-taken gebruiken Ja/Nee, de andere
// taken een getypte lijst of een getal. Na een juist antwoord volgt uitleg.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  tasks: { type: Array, default: () => labTypes.sets.defaults.tasks },
  showPrompt: { type: Boolean, default: false },
})
const emit = defineEmits(['update:title', 'focus-heading'])

const inputId = `${useId()}-answer`
const feedbackId = `${inputId}-feedback`
const index = ref(0)
const choice = ref(null)
const answer = ref('')
const feedback = ref(null)
const field = ref(null)
const nextButton = ref(null)

const tasks = computed(() => props.tasks?.length ? props.tasks : labTypes.sets.defaults.tasks)
const task = computed(() => tasks.value[Math.min(index.value, tasks.value.length - 1)])
const last = computed(() => index.value >= tasks.value.length - 1)
const booleanTask = computed(() => task.value.kind === 'membership' || task.value.kind === 'subset')
const solved = computed(() => feedback.value?.kind === 'correct')
const hasError = computed(() => Boolean(feedback.value) && feedback.value.kind !== 'correct')
const phase = computed(() => feedback.value?.kind ?? 'idle')

const title = computed(() => {
  if (task.value.kind === 'tree') return 'Tel met een boomdiagram.'
  if (task.value.kind === 'count') return 'Tel met een venndiagram.'
  return 'Werk met verzamelingen.'
})
watch(title, text => emit('update:title', text), { immediate: true })

const placeholder = computed(() => task.value.kind === 'list' ? 'bv. 2, 4, 6' : 'bv. 12')
const inputMode = computed(() => task.value.kind === 'list' ? 'text' : 'numeric')
const hintText = computed(() => task.value.hint
  || (task.value.kind === 'list'
    ? 'Schrijf de getallen gescheiden door komma’s, bijvoorbeeld 2, 4, 6.'
    : 'Reken stap voor stap en controleer je antwoord.'))

const setSummary = computed(() => {
  if (task.value.kind === 'tree' || task.value.kind === 'count') return ''
  const sets = task.value.sets ?? {}
  return `A = ${formatSet(sets.A)} · B = ${formatSet(sets.B)}`
})

const treeView = computed(() => {
  if (task.value.kind !== 'tree') return null
  const groups = Array.isArray(task.value.groups) ? task.value.groups : []
  const count = treeCount(task.value)
  const formula = `${groups.map(group => group?.options?.length ?? 0).join(' × ')} = ${count}`
  if (count > 10) {
    return { tooLarge: true, count, height: 0, nodes: [], edges: [], headers: [], formula }
  }
  const combinations = treeCombinations(task.value)
  const width = 520
  const levelCount = groups.length
  const leafCount = Math.max(1, combinations.length)
  const top = 54
  const rowGap = 34
  const height = Math.max(180, top + rowGap * (leafCount - 1) + 36)
  const xFor = level => levelCount === 0 ? 28 : Math.round(60 + (level * (width - 120)) / levelCount)
  const leafY = i => leafCount === 1
    ? top + (height - top - 30) / 2
    : top + (i * (height - top - 30)) / (leafCount - 1)

  let leafIndex = 0
  let nodeIndex = 0
  const nodes = []
  const edges = []

  function makeBranch(level, prefix) {
    const options = Array.isArray(groups[level]?.options) ? groups[level].options : []
    return options.map(option => {
      const combination = [...prefix, option]
      const node = {
        key: `node-${nodeIndex++}`,
        level: level + 1,
        label: option,
        combination,
        x: xFor(level + 1),
        y: 0,
        children: [],
      }
      if (level + 1 === groups.length) {
        node.y = leafY(leafIndex++)
      } else {
        node.children = makeBranch(level + 1, combination)
        node.y = (node.children[0].y + node.children[node.children.length - 1].y) / 2
      }
      return node
    })
  }

  const root = { level: 0, x: 28, y: height / 2, children: [] }
  root.children = levelCount ? makeBranch(0, []) : []
  if (root.children.length) {
    root.y = (root.children[0].y + root.children[root.children.length - 1].y) / 2
  }

  function collect(parent) {
    for (const child of parent.children) {
      edges.push({
        key: `edge-${parent.level}-${child.key}`,
        x1: parent.x, y1: parent.y, x2: child.x, y2: child.y,
      })
      nodes.push({
        key: child.key,
        x: child.x,
        y: child.y,
        level: child.level,
        label: child.label,
        combination: child.combination.join(' + '),
        leaf: child.level === groups.length,
      })
      collect(child)
    }
  }
  collect(root)

  const headers = groups.map((group, groupIndex) => ({
    key: `header-${groupIndex}`,
    x: xFor(groupIndex + 1),
    label: group?.label ?? '',
  }))
  const description = `Boomdiagram met ${groups.length} ${groups.length === 1 ? 'groep' : 'groepen'}: ${groups.map(group => `${group?.label ?? ''} (${group?.options?.length ?? 0})`).join(', ')}. In totaal ${count} combinaties.`
  return {
    tooLarge: false, count, height, nodes, edges, headers, formula, description,
    root: { x: root.x, y: root.y },
  }
})

const figureDescription = computed(() => {
  if (task.value.kind === 'tree') return treeView.value?.description ?? ''
  return ''
})

function choose(value) {
  if (solved.value) return
  if (choice.value !== value) {
    choice.value = value
    if (feedback.value && feedback.value.kind !== 'correct') feedback.value = null
  }
}

async function submit() {
  if (solved.value) return
  let result
  if (booleanTask.value) {
    if (choice.value === null) return
    const expected = task.value.kind === 'membership' ? membership(task.value) : subsetResult(task.value)
    const correct = checkMembership(choice.value === 'ja', expected)
    result = { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Nog niet.' }
  } else if (task.value.kind === 'list') {
    result = checkSetInput(answer.value, task.value.expected)
  } else {
    result = checkNumber(answer.value, task.value.expected)
  }
  feedback.value = result
  await nextTick()
  if (result.kind === 'correct') nextButton.value?.focus({ preventScroll: true })
  else if (!booleanTask.value) field.value?.focus({ preventScroll: true })
}

async function advance() {
  if (!solved.value) return
  index.value = last.value ? 0 : index.value + 1
  choice.value = null
  answer.value = ''
  feedback.value = null
  await nextTick()
  emit('focus-heading')
}
</script>

<template>
  <div class="sets-lab" role="group" aria-label="Werk met verzamelingen"
    :data-task="index + 1" :data-task-count="tasks.length" :data-kind="task.kind"
    :data-phase="phase">
    <div v-if="showPrompt" class="sets-lab__prompt-slot">
      <slot name="prompt" />
    </div>

    <div class="sets-lab__visual">
      <p class="sets-lab__progress" data-progress="task">Opgave {{ index + 1 }} van {{ tasks.length }}</p>
      <template v-if="task.kind === 'tree'">
        <svg v-if="treeView && !treeView.tooLarge" class="sets-lab__tree"
          :viewBox="`0 0 520 ${treeView.height}`" role="img" :aria-label="figureDescription">
          <g class="sets-lab__tree-edges" aria-hidden="true">
            <line v-for="edge in treeView.edges" :key="edge.key"
              :x1="edge.x1" :y1="edge.y1" :x2="edge.x2" :y2="edge.y2" />
          </g>
          <g class="sets-lab__tree-headers" aria-hidden="true">
            <text v-for="header in treeView.headers" :key="header.key"
              :x="header.x" :y="18" text-anchor="middle">{{ header.label }}</text>
          </g>
          <g class="sets-lab__tree-node" v-for="node in treeView.nodes" :key="node.key"
            :data-level="node.level" :data-leaf="node.leaf ? 'true' : 'false'">
            <title>{{ node.combination }}</title>
            <circle :cx="node.x" :cy="node.y" r="5" />
            <text :x="node.x" :y="node.y - 12" text-anchor="middle">{{ node.label }}</text>
          </g>
          <circle class="sets-lab__tree-root" :cx="treeView.root.x" :cy="treeView.root.y" r="6" aria-hidden="true" />
          <g class="sets-lab__tree-label" aria-hidden="true">
            <text :x="treeView.root.x" :y="treeView.root.y - 14" text-anchor="middle">Start</text>
          </g>
        </svg>
        <p v-else class="sets-lab__tree-note">
          De boom heeft meer dan tien takken. Bereken het aantal met de productregel:
          <strong>{{ treeView.formula }}</strong>.
        </p>
        <p class="sets-lab__legend">
          Groepen:
          <template v-for="(group, groupIndex) in task.groups" :key="groupIndex">
            {{ group.label }} ({{ group.options.length }}){{ groupIndex < task.groups.length - 1 ? ' · ' : '' }}
          </template>
        </p>
      </template>
      <template v-else-if="task.kind === 'count'">
        <VennFigure class="sets-lab__figure" :counts="task.counts" />
      </template>
      <template v-else>
        <VennFigure class="sets-lab__figure" :sets="task.sets" :outside="task.outside ?? []"
          :highlight="task.kind === 'membership' ? task.element : null" />
        <p class="sets-lab__legend">{{ setSummary }}</p>
      </template>
    </div>

    <div class="sets-lab__work">
      <p class="sets-lab__prompt"><MathText :text="task.prompt" /></p>

      <template v-if="booleanTask">
        <div class="sets-lab__choices" role="group" aria-label="Kies ja of nee">
          <button type="button" class="sets-lab__choice"
            :class="{
              'sets-lab__choice--selected': choice === 'ja',
              'sets-lab__choice--incorrect': feedback?.kind === 'incorrect' && choice === 'ja',
              'sets-lab__choice--correct': solved && choice === 'ja',
            }"
            data-choice="ja" :aria-pressed="choice === 'ja'"
            :aria-disabled="solved ? 'true' : undefined" @click="choose('ja')">Ja</button>
          <button type="button" class="sets-lab__choice"
            :class="{
              'sets-lab__choice--selected': choice === 'nee',
              'sets-lab__choice--incorrect': feedback?.kind === 'incorrect' && choice === 'nee',
              'sets-lab__choice--correct': solved && choice === 'nee',
            }"
            data-choice="nee" :aria-pressed="choice === 'nee'"
            :aria-disabled="solved ? 'true' : undefined" @click="choose('nee')">Nee</button>
        </div>
        <div class="sets-lab__actions">
          <button v-if="!solved" type="button" class="btn btn-ghost sets-lab__check"
            :disabled="choice === null" @click="submit">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost sets-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </template>

      <form v-else class="sets-lab__answer" @submit.prevent="submit">
        <label :for="inputId" class="sets-lab__label">Jouw antwoord</label>
        <div class="sets-lab__row">
          <input :id="inputId" ref="field" v-model="answer" class="sets-lab__input" type="text"
            :inputmode="inputMode" :placeholder="placeholder"
            autocomplete="off" autocapitalize="off" spellcheck="false"
            :readonly="solved" :aria-invalid="hasError || undefined" :aria-describedby="feedbackId" />
          <button v-if="!solved" type="submit" class="btn btn-ghost sets-lab__check">
            Controleer <PhCheck aria-hidden="true" />
          </button>
          <button v-else ref="nextButton" type="button" class="btn btn-ghost sets-lab__next" @click="advance">
            <template v-if="!last">Volgende <PhArrowRight aria-hidden="true" /></template>
            <template v-else>Opnieuw <PhArrowCounterClockwise aria-hidden="true" /></template>
          </button>
        </div>
      </form>

      <div :id="feedbackId" class="sets-lab__feedback" role="status" aria-atomic="true"
        :data-verdict="phase">
        <template v-if="feedback?.kind === 'correct'">
          <p class="sets-lab__verdict sets-lab__verdict--correct">
            <PhCheck aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="sets-lab__explanation"><MathText :text="task.explanation" /></p>
        </template>
        <template v-else-if="feedback?.kind === 'incorrect'">
          <p class="sets-lab__verdict sets-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
          <p class="sets-lab__hint"><MathText :text="hintText" /></p>
        </template>
        <template v-else-if="feedback">
          <p class="sets-lab__verdict sets-lab__verdict--incorrect">
            <PhX aria-hidden="true" />
            <span>{{ feedback.message }}</span>
          </p>
        </template>
        <p v-else class="sets-lab__instruction">
          {{ booleanTask ? 'Kies Ja of Nee en druk op Controleer.' : 'Typ je antwoord en druk op Controleer.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sets-lab {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1.1fr) minmax(250px, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  align-items: center;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px) clamp(10px, 2.6vw, 36px);
  width: 100%;
  min-width: 0;
  min-height: 0;
  margin-inline: auto;
  color: var(--color-ink);
  font-size: clamp(15px, 1.65vw, 25px);
  line-height: 1.2;
}
.sets-lab p { margin: 0; }
.sets-lab__prompt-slot { grid-column: 1 / -1; min-width: 0; }
.sets-lab__prompt-slot :deep(.lab-prompt) {
  max-width: 76ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 20px);
  line-height: 1.2;
  text-align: center;
}
.sets-lab__visual {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: clamp(2px, .6dvh, 6px);
  min-width: 0;
  min-height: 0;
}
.sets-lab__progress { font-weight: 650; text-align: center; }
.sets-lab__figure { width: min(100%, 27rem); }
.sets-lab__tree { display: block; width: min(100%, 34rem); height: auto; }
.sets-lab__legend {
  max-width: 100%;
  font-size: clamp(14px, 1.4vw, 20px);
  font-weight: 650;
  text-align: center;
  overflow-wrap: anywhere;
}
.sets-lab__tree-note {
  max-width: 36ch;
  font-weight: 650;
  text-align: center;
}
.sets-lab__tree-root { fill: var(--color-ink); }
.sets-lab__tree-edges line {
  stroke: var(--color-ink);
  stroke-width: 2;
}
.sets-lab__tree-node circle { fill: var(--color-digital); }
.sets-lab__tree text {
  fill: var(--color-ink);
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 4px;
  stroke-linejoin: round;
}
.sets-lab__tree-headers text {
  fill: var(--color-digital);
  font-size: 13px;
  font-weight: 800;
}
.sets-lab__tree-label text { font-size: 13px; font-weight: 650; }
.sets-lab__work {
  display: grid;
  align-content: center;
  gap: clamp(4px, 1.1dvh, 12px);
  min-width: 0;
}
.sets-lab__prompt {
  font-weight: 650;
  overflow-wrap: anywhere;
}
.sets-lab__choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  min-width: 0;
}
.sets-lab__choice {
  min-width: 44px;
  min-height: 52px;
  padding: .2em .5em;
  border-bottom: 2px solid var(--abc-rule);
  border-radius: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: clamp(19px, 1.9vw, 28px);
  font-weight: 700;
  cursor: pointer;
}
.sets-lab__choice:hover:not([aria-disabled='true']) { background: var(--color-digital-soft); }
.sets-lab__choice[aria-disabled='true'] { cursor: default; }
.sets-lab__choice--selected {
  border-color: var(--color-digital);
  background: var(--color-digital-soft);
}
.sets-lab__choice--incorrect {
  border-color: var(--color-presentation);
  background: var(--color-presentation-soft);
}
.sets-lab__choice--correct {
  border-color: var(--color-workbook);
  background: var(--color-workbook-soft);
}
.sets-lab__choice:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.sets-lab__answer { display: grid; gap: 4px; min-width: 0; }
.sets-lab__label { font-weight: 650; }
.sets-lab__row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.sets-lab__input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 52px;
  padding: .3em .6em;
  border: 2px solid var(--color-line);
  border-radius: 0;
  color: var(--color-ink);
  background: var(--color-panel);
  font: inherit;
  font-size: clamp(20px, 2vw, 30px);
  font-weight: 600;
  line-height: 1.2;
}
.sets-lab__input:focus-visible {
  outline: 3px solid var(--color-digital);
  outline-offset: 2px;
}
.sets-lab__input[aria-invalid='true'] { border-color: var(--color-presentation); }
.sets-lab__input:read-only { background: var(--color-panel-muted); }
.sets-lab__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.sets-lab__check,
.sets-lab__next {
  flex: 0 0 auto;
  min-height: 44px;
  white-space: nowrap;
}
.sets-lab__feedback {
  display: grid;
  gap: 2px;
  min-height: 1.4em;
}
.sets-lab__verdict {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  font-weight: 750;
  overflow-wrap: anywhere;
}
.sets-lab__verdict svg {
  flex: 0 0 auto;
  width: 1.1em;
  height: 1.1em;
}
.sets-lab__verdict--correct { color: var(--color-workbook); }
.sets-lab__verdict--incorrect { color: var(--color-presentation); }
.sets-lab__instruction,
.sets-lab__hint,
.sets-lab__explanation {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sets-lab__explanation {
  padding-inline-start: 10px;
  border-inline-start: 4px solid var(--color-digital);
}
.sets-lab :deep(.guided-math-text) { overflow-wrap: anywhere; }

@media (max-height: 560px) {
  .sets-lab {
    gap: 2px 12px;
    font-size: clamp(13px, 1.7vw, 16px);
  }
  .sets-lab__prompt-slot :deep(.lab-prompt) { font-size: clamp(12px, 1.5vw, 14px); line-height: 1.12; }
  .sets-lab__figure { width: min(100%, 18rem); }
  .sets-lab__tree { width: min(100%, 22rem); }
  .sets-lab__legend { font-size: clamp(12px, 1.5vw, 14px); }
  .sets-lab__choice { min-height: 44px; font-size: clamp(16px, 2vw, 20px); }
  .sets-lab__input { min-height: 44px; font-size: clamp(16px, 2.2vw, 20px); }
  .sets-lab__label,
  .sets-lab__prompt,
  .sets-lab__instruction,
  .sets-lab__hint,
  .sets-lab__explanation,
  .sets-lab__verdict { font-size: clamp(12.5px, 1.6vw, 14px); line-height: 1.14; }
  .sets-lab__check,
  .sets-lab__next { min-height: 44px; font-size: clamp(13px, 1.8vw, 16px); }
}
</style>
