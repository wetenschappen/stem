import { createApp } from 'vue'
import '../style.css'
import GuidedPath from './GuidedPath.vue'
import { lesson, steps, STORAGE_KEY } from '../lessons/boyle.js'

createApp(GuidedPath, { lesson, steps, storageKey: STORAGE_KEY }).mount('#app')
