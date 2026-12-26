import { createApp } from 'vue'
import Fixture from './Fixture.vue'
import '../../src/style.css'
import '../../src/paper-theme.css'

// Deze oefenles wordt alleen door de lokale testpagina geladen.
if (new URLSearchParams(location.search).get('view') === 'bord') {
  const { secondLesson } = await import('./second-lesson.js')
  const { board } = await secondLesson.load()
  const { default: AbcBoard } = await import('../../src/abc/AbcBoard.vue')
  createApp(AbcBoard, { lesson: board }).mount('#app')
} else {
  createApp(Fixture).mount('#app')
}
