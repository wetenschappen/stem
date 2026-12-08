import { createApp, h } from 'vue'
import NamePicker from './teacher/NamePicker.vue'

// Dezelfde sneltoets, onafhankelijk van de gekozen HTML-ingang of activiteit.
export function mountPage(Page, props) {
  return createApp({ render: () => [h(Page, props), h(NamePicker)] }).mount('#app')
}
