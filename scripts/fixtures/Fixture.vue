<script setup>
import { ref } from 'vue'
import GuidedPath from '../../src/guided/GuidedPath.vue'
import BoardToolbox from '../../src/abc/BoardToolbox.vue'
import ActivityText from '../../src/abc/ActivityText.vue'
import GasVolumeComparison from '../../src/abc/GasVolumeComparison.vue'
import NamePicker from '../../src/teacher/NamePicker.vue'
import { lesson } from '../../src/lessons/boyle.js'

const view = new URLSearchParams(location.search).get('view')
const toolbox = ref(null)
const formula = String.raw`\(2r=d\)`
const pressure = String.raw`Bereken de druk \(p_2\).`
const quiz = { type: 'quiz', section: 'Controle', source: 'Testvraag', title: 'Kies de diameter', question: formula,
  options: [String.raw`\(r\)`, String.raw`\(2r\)`], answer: 1, hint: formula, correct: formula }
const steps = [
  { ...quiz, id: 'instap', diagnostic: true },
  { ...quiz, id: 'hulp', final: true },
  { id: 'werk', type: 'work', activity: 'formule', section: 'Werk', source: 'Testmodel', title: 'Controleer je model',
    wide: true, instructions: [String.raw`\[d=${Array(30).fill('r').join('+')}\]`], checks: ['Getekend', 'Gecontroleerd'],
    strategy: ['Meet de straal.'], note: 'Gebruik een vaste eenheid.', links: [{ url: 'https://example.org/', label: 'Voorbeeld' }], support: [formula] },
]
</script>
<template>
  <GuidedPath v-if="view === 'pad'" :lesson="{ ...lesson, id: 'fixture' }" :steps="steps" storage-key="stem:fixture:varianten">
    <template #activity="{ step }"><p v-if="step.activity">Model bij de opdracht</p></template>
  </GuidedPath>
  <template v-else-if="view === 'dialoog'">
    <label>Typveld <input id="typveld"></label>
    <button @click="toolbox.open()">Toolbox</button><BoardToolbox ref="toolbox" /><NamePicker :names="[]" />
  </template>
  <template v-else-if="view === 'tekst'">
    <p id="formule"><ActivityText :text="pressure" :emphasis="['druk', 'p']" /></p>
    <GasVolumeComparison before-volume="100 mL" after-volume="75 mL" />
  </template>
</template>
