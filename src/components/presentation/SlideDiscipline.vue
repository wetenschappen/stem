<script setup>
import { computed } from 'vue'
import { PhBookOpenText, PhHandPointing, PhSpeakerSlash, PhTimer } from '@phosphor-icons/vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

const props = defineProps({ slide: { type: Object, required: true } })

const ruleIcons = [
  { component: PhSpeakerSlash, label: 'Stilte' },
  { component: PhBookOpenText, label: 'Boeken' },
  { component: PhHandPointing, label: 'Wijsvinger omhoog' },
  { component: PhTimer, label: 'Timer van 50 minuten', duration: '50 min' },
]

function ruleBullets(rule) {
  if (Array.isArray(rule?.bullets)) return rule.bullets.filter(Boolean)
  return rule?.text ? [rule.text] : []
}

const ruleColumns = computed(() => {
  const rules = Array.isArray(props.slide.rules) ? props.slide.rules : []
  return rules.slice(0, ruleIcons.length).map((rule, index) => ({
    ...ruleIcons[index],
    bullets: ruleBullets(rule),
    index,
  }))
})
const extraRules = computed(() => {
  const rules = Array.isArray(props.slide.rules) ? props.slide.rules : []
  return rules.slice(ruleIcons.length).flatMap(ruleBullets)
})

function cleanUrl(url) {
  return (url || '').replace(/^https?:\/\//, '').replace(/\/$/, '')
}
</script>

<template>
  <!-- Opening agreements: four large icons, each with short keywords underneath. -->
  <MathSlideWrapper :title="slide.title || 'Afspraken'">
    <p v-if="slide.subtitle" class="text-slide-body text-slide-ink mb-10" v-html="slide.subtitle"></p>
    <div v-if="ruleColumns.length" class="discipline-grid">
      <div v-for="item in ruleColumns" :key="item.index" class="discipline-column">
        <div class="discipline-icon" role="img" :aria-label="item.label">
          <component :is="item.component" :size="240" weight="regular" aria-hidden="true" class="discipline-symbol" />
          <span v-if="item.duration" class="discipline-duration">{{ item.duration }}</span>
        </div>
        <ul v-if="item.bullets.length" class="discipline-rule-list">
          <li v-for="(bullet, bulletIndex) in item.bullets" :key="bulletIndex" class="discipline-keyword" v-html="bullet"></li>
        </ul>
      </div>
    </div>
    <ul v-if="extraRules.length" class="slide-list text-slide-body text-slide-ink leading-relaxed discipline-extra-rules">
      <li v-for="(rule, index) in extraRules" :key="index" class="discipline-rule" v-html="rule"></li>
    </ul>
    <p v-if="slide.note" class="text-slide-body text-slide-ink mt-10" v-html="slide.note"></p>
    <p v-else-if="slide.cursusLink" class="text-slide-body text-slide-ink mt-10">
      Lesmateriaal: <strong class="select-all">{{ cleanUrl(slide.cursusLink) }}</strong>
    </p>
  </MathSlideWrapper>
</template>

<style scoped>
.discipline-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
  gap: 20px;
  max-width: 1720px;
  margin: 0 auto;
}

.discipline-column {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.discipline-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-height: 288px;
  margin-bottom: 16px;
}

.discipline-symbol {
  flex: none;
  color: var(--color-slide-red);
}

.discipline-duration {
  color: var(--color-slide-red);
  font-family: 'IBM Plex Mono', monospace;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}

.discipline-rule-list {
  display: grid;
  gap: 6px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: 0;
  text-align: left;
  list-style: none;
}

.discipline-keyword {
  position: relative;
  padding-left: 34px;
  color: var(--color-slide-ink);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.discipline-keyword::before {
  content: '\25AA';
  position: absolute;
  left: 0;
  top: -0.06em;
  color: var(--color-slide-red);
  font-size: .8em;
  font-weight: 700;
}

.discipline-extra-rules {
  max-width: 1720px;
  margin: 32px auto 0;
}
</style>
