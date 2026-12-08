import { createApp } from 'vue'
import '../style.css'
import AbcBoard from './AbcBoard.vue'
import { board } from '../lessons/boyle.js'

createApp(AbcBoard, { lesson: board }).mount('#app')
