import { mountPage } from '../mount-page.js'
import '../style.css'
import GuidedPath from './GuidedPath.vue'
import { lesson, steps, STORAGE_KEY } from '../lessons/boyle.js'

mountPage(GuidedPath, { lesson, steps, storageKey: STORAGE_KEY })
