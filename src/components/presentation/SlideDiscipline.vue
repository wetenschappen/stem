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
  <!-- Opening agreements are a normal content slide, not four giant boxes. -->
  <MathSlideWrapper :title="slide.title || 'Afspraken'">
    <p v-if="slide.subtitle" class="text-slide-body text-slide-ink mb-10" v-html="slide.subtitle"></p>
    <div v-if="ruleColumns.length" class="discipline-grid">
      <div v-for="item in ruleColumns" :key="item.index" class="discipline-column">
        <div class="discipline-icon" role="img" :aria-label="item.label">
          <component :is="item.component" :size="144" weight="regular" aria-hidden="true" class="text-slide-red" />
          <span v-if="item.duration" class="discipline-duration">{{ item.duration }}</span>
        </div>
        <ul v-if="item.bullets.length" class="slide-list text-slide-body text-slide-ink leading-relaxed discipline-rule-list">
          <li v-for="(bullet, bulletIndex) in item.bullets" :key="bulletIndex" class="discipline-rule" v-html="bullet"></li>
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
  gap: 32px;
  max-width: 1500px;
  margin: 0 auto;
}

.discipline-column {
  min-width: 0;
}

.discipline-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 168px;
  margin-bottom: 16px;
}

.discipline-duration {
  color: var(--color-slide-red);
  font-family: 'IBM Plex Mono', monospace;
  font-size: 30px;
  font-weight: 700;
  white-space: nowrap;
}

.discipline-extra-rules {
  max-width: 1500px;
  margin: 32px auto 0;
}
</style>
