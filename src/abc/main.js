import { mountLesson } from '../mount-page.js'
import '../style.css'
import '../paper-theme.css'
import AbcBoard from './AbcBoard.vue'

mountLesson(AbcBoard, 'path', ({ board }) => ({ lesson: board }))
