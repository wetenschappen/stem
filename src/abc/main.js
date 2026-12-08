import { mountPage } from '../mount-page.js'
import '../style.css'
import '../paper-theme.css'
import AbcBoard from './AbcBoard.vue'
import { board } from '../lessons/boyle.js'

mountPage(AbcBoard, { lesson: board })
