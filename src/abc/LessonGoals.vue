<script setup>
defineProps({
  objectives: { type: Array, required: true },
  condition: { type: String, default: '' },
})
</script>

<template>
  <div class="goal-list">
    <p v-if="condition" class="goal-condition">{{ condition }}</p>
    <ol class="goal-order">
      <li v-for="(objective, index) in objectives" :key="index" class="goal-card">
        <span class="goal-number" aria-hidden="true">{{ index + 1 }}</span>
        <p class="goal-sentence">
          <span>{{ objective.prefix }}</span><strong class="goal-action">{{ objective.verb }}</strong><span>{{ objective.suffix }}</span>
        </p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.goal-list {
  --goal-copy-size: clamp(32px, min(3.2vw, 6.6vh), 42px);
  width: min(100%, 72ch);
  margin-inline: auto;
  font-size: var(--goal-copy-size);
}
.goal-condition {
  margin: 0 0 clamp(16px, 2.2vh, 28px);
  color: var(--color-ink);
  font-size: clamp(20px, 1.8vw, 26px);
  font-weight: 600;
  line-height: 1.3;
  text-wrap: pretty;
}
.goal-order {
  display: grid;
  gap: clamp(48px, 10vh, 120px);
  margin: 0;
  padding: 0;
  list-style: none;
}
.goal-card {
  display: grid;
  grid-template-columns: clamp(44px, 4.4vw, 64px) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(12px, 1.8vw, 28px);
  min-width: 0;
  background: transparent;
}
.goal-number {
  display: block;
  transform: translateY(.1em);
  color: var(--color-digital);
  font: 700 1.2em/1 var(--abc-marker-font);
  text-align: center;
}
.goal-sentence {
  min-width: 0;
  margin: 0;
  color: var(--color-ink);
  font-size: var(--goal-copy-size);
  font-weight: 500;
  line-height: 1.22;
  letter-spacing: -.012em;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.goal-action { color: var(--color-ink); font-weight: 700 }

@media (min-width: 761px) and (max-height: 520px) {
  .goal-list { --goal-copy-size: clamp(22px, 2.8vw, 26px) }
  .goal-condition {
    margin-block-end: clamp(10px, 2vh, 16px);
    font-size: clamp(18px, 2vw, 22px);
    line-height: 1.22;
  }
  .goal-order { gap: clamp(24px, 4vh, 32px) }
  .goal-card {
    grid-template-columns: clamp(38px, 5vw, 48px) minmax(0, 1fr);
    column-gap: clamp(10px, 1.8vw, 18px);
  }
  .goal-number { font-size: clamp(32px, 4vw, 40px) }
  .goal-sentence { line-height: 1.2 }
}

@media (max-width: 760px), (max-height: 440px) {
  .goal-list { --goal-copy-size: clamp(18px, 2.8vw, 22px) }
  .goal-condition {
    margin-block-end: clamp(8px, 1.5vh, 14px);
    font-size: clamp(16px, 2.4vw, 20px);
    line-height: 1.25;
  }
  .goal-order { gap: clamp(12px, 2.8vh, 18px) }
  .goal-card {
    grid-template-columns: clamp(32px, 5vw, 42px) minmax(0, 1fr);
    column-gap: clamp(8px, 1.8vw, 14px);
  }
  .goal-number { font-size: clamp(28px, 5.2vw, 38px) }
  .goal-sentence { line-height: 1.24 }
}
@media (max-width: 760px) and (min-height: 620px) {
  .goal-list { --goal-copy-size: 22px }
  .goal-number { font-size: 32px }
}
@media (max-width: 240px) {
  .goal-card { grid-template-columns: minmax(0, 1fr) }
  .goal-number { text-align: left }
}
</style>
