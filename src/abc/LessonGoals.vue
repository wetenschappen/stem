<script setup>
defineProps({ objectives: { type: Array, required: true } })
</script>

<template>
  <div class="goal-list">
    <article v-for="objective in objectives" :key="objective.title" class="goal-card">
      <h3>{{ objective.title }}</h3>
      <p>{{ objective.goal }}</p>
      <p><strong>Zo toon ik het:</strong> {{ objective.evidence }}</p>
    </article>
  </div>
</template>

<style scoped>
.goal-list { display: grid; gap: clamp(20px, 2.2vw, 28px) }
.goal-card { display: grid; gap: 6px; font-size: clamp(17px, 1.55vw, 23px); line-height: 1.45 }
.goal-card h3 { font-weight: 700; font-size: 1.18em; line-height: 1.25 }
.goal-card p { max-width: 62ch; text-wrap: pretty }
</style>
