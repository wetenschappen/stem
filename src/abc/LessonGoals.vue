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
.goal-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr)); gap:16px; margin-block:16px }
.goal-card { background:var(--color-panel); border:2px solid var(--color-line); padding:16px; display:grid; align-content:start; gap:8px; font-size:clamp(17px,1.4vw,23px) }
.goal-card h3 { font-weight:700; font-size:1.15em }
</style>
