import { createApp, h, nextTick, onMounted, onUnmounted, ref } from 'vue'
import NamePicker from './teacher/NamePicker.vue'
import { lessons } from './data/catalog.js'
import { lessonAt } from './data/lesson-entry.js'

const lessonViewport = '(min-width: 901px) and (min-height: 560px)'

// Dezelfde schermmelding en naamkiezer voor elke HTML-ingang.
export function mountPage(Page, props) {
  return createApp({
    setup() {
      const viewport = window.matchMedia(lessonViewport)
      const hasRoom = ref(viewport.matches)
      const notice = ref(null)

      async function onViewportChange(event) {
        hasRoom.value = event.matches
        if (!event.matches) {
          await nextTick()
          notice.value?.focus({ preventScroll: true })
        }
      }

      onMounted(() => viewport.addEventListener('change', onViewportChange))
      onUnmounted(() => viewport.removeEventListener('change', onViewportChange))

      return () => [
        h('div', { class: 'page-shell', hidden: !hasRoom.value, inert: hasRoom.value ? null : '' }, [h(Page, props)]),
        hasRoom.value ? h(NamePicker) : null,
        !hasRoom.value
          ? h('main', { class: 'desktop-notice', ref: notice, tabindex: -1 }, [
            h('h1', 'Open STEM op een computer'),
            h('p', 'Het lesbord is gemaakt voor een groot scherm. Open deze link op een computer of maak je browservenster groter.'),
          ])
          : null,
      ]
    },
  }).mount('#app')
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
