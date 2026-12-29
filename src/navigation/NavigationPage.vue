<script setup>
import { PhArrowLeft, PhArrowRight, PhBookOpen, PhChalkboard, PhMathOperations, PhPlanet, PhUsersThree } from '@phosphor-icons/vue'
import { classes, subjects, lessonsFor, readSelection } from '../data/catalog.js'
import { leerplandoelById } from '../data/leerplandoelen.js'

const props = defineProps({ showLessons: Boolean })
const base = import.meta.env.BASE_URL
const { group, subject } = readSelection(window.location.search)
const ready = Boolean(group && subject)
const available = props.showLessons && ready ? lessonsFor(group.id, subject.id) : []
const previous = new URLSearchParams()
if (group) previous.set('klas', group.id)
if (subject) previous.set('vak', subject.id)
const start = previous.size ? `${base}?${previous}` : base
const fields = [
  { name: 'klas', label: 'Klas', choices: classes, selected: group, icon: PhUsersThree },
  { name: 'vak', label: 'Vak', choices: subjects, selected: subject, icon: PhBookOpen },
]
const subjectIcons = { fysica: PhPlanet, wiskunde: PhMathOperations }
const lpdOf = lesson => lesson.lpd ? leerplandoelById(lesson.lpd) : null
</script>

<template>
  <div class="navigation-page">
    <header class="navigation-toolbar">
      <div class="navigation-toolbar-inner">
        <span class="navigation-brand"><PhChalkboard aria-hidden="true" /> STEM</span>
        <a v-if="showLessons" class="navigation-tab" :href="start"><PhArrowLeft aria-hidden="true" /> Klas en vak</a>
        <span v-else class="navigation-tab" aria-current="page">Start</span>
      </div>
    </header>

    <main class="navigation-sheet">
      <h1>{{ !showLessons ? 'Kies je klas en vak' : ready ? 'Kies een les' : 'Kies eerst je klas en vak' }}</h1>

      <form v-if="!showLessons" class="navigation-content" :action="`${base}lessen/`" method="get">
        <div class="choice-fields">
          <fieldset v-for="field in fields" :key="field.name">
            <legend>{{ field.label }}</legend>
            <div class="choice-options">
              <label v-for="choice in field.choices" :key="choice.id" class="navigation-card choice-card paper-card">
                <component :is="field.name === 'vak' ? subjectIcons[choice.id] ?? field.icon : field.icon" class="navigation-card-icon" aria-hidden="true" />
                <strong>{{ choice.label }}</strong>
                <input
                  type="radio"
                  :name="field.name"
                  :value="choice.id"
                  :checked="choice.id === (field.selected?.id ?? (field.choices.length === 1 ? field.choices[0].id : null))"
                  required
                >
              </label>
            </div>
          </fieldset>
        </div>
        <button class="navigation-next" type="submit">Bekijk lessen <PhArrowRight aria-hidden="true" /></button>
      </form>

      <section v-else-if="ready" class="navigation-content lesson-selection" aria-label="Beschikbare lessen">
        <p class="selection-context">{{ group.label }} · {{ subject.label }}</p>
        <ul v-if="available.length" class="lesson-list">
          <li v-for="lesson in available" :key="lesson.id">
            <a class="navigation-card lesson-card paper-card" :href="base + lesson.path">
              <component :is="subjectIcons[lesson.subjectId] ?? PhChalkboard" class="navigation-card-icon" aria-hidden="true" />
              <span class="lesson-copy"><strong>{{ lesson.title }}</strong><span>{{ lesson.label }}</span><span v-if="lpdOf(lesson)" class="lesson-lpd">{{ lpdOf(lesson).code }} · {{ lpdOf(lesson).audience }}</span></span>
              <PhArrowRight class="lesson-arrow" aria-hidden="true" />
            </a>
          </li>
        </ul>
        <p v-else>Er staan nog geen lessen klaar voor deze combinatie.</p>
      </section>
      <p v-else class="navigation-content">Deze link bevat geen geldige combinatie van klas en vak.</p>
    </main>
  </div>
</template>

<style scoped src="./navigation.css"></style>
