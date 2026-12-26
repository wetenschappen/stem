import { mountLesson } from '../mount-page.js'
import '../style.css'
import GuidedPath from './GuidedPath.vue'

mountLesson(GuidedPath, 'guidedPath', ({ lesson, steps, STORAGE_KEY }) => ({
  lesson, steps, storageKey: STORAGE_KEY,
}))
