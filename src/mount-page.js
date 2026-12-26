import { createApp, h } from 'vue'
import NamePicker from './teacher/NamePicker.vue'
import { lessons } from './data/catalog.js'
import { lessonAt } from './data/lesson-entry.js'

// Dezelfde sneltoets, onafhankelijk van de gekozen HTML-ingang of activiteit.
export function mountPage(Page, props) {
  return createApp({ render: () => [h(Page, props), h(NamePicker)] }).mount('#app')
}

export async function mountLesson(Page, field, propsFor) {
  const item = lessonAt(lessons, field, window.location.pathname, import.meta.env.BASE_URL)
  try {
    if (!item) throw new Error(`Onbekende lesroute: ${window.location.pathname}`)
    const data = await item.load()
    const links = data.board.phases.flatMap(phase => phase.cards).filter(card => card.kind === 'guided')
    if (links.some(card => !item.guidedPath || card.path !== item.guidedPath)) {
      throw new Error(`Verkeerde leerlinglink voor ${item.id}`)
    }
    mountPage(Page, propsFor(data))
  } catch (error) {
    console.error(error)
    const notice = document.createElement('p')
    notice.setAttribute('role', 'alert')
    notice.textContent = item ? 'De les kon niet laden. Probeer het opnieuw.' : 'Deze leslink is onbekend.'
    document.getElementById('app').replaceChildren(notice)
  }
}
