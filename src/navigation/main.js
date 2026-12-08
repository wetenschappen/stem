import { mountPage } from '../mount-page.js'
import '../style.css'
import '../paper-theme.css'
import NavigationPage from './NavigationPage.vue'

mountPage(NavigationPage, { showLessons: document.getElementById('app').dataset.page === 'lessons' })
