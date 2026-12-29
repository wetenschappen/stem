<script setup>
defineProps({
  zero: { type: String, required: true },
  left: { type: String, required: true },
  right: { type: String, required: true },
  description: { type: String, default: '' },
  presentation: { type: Boolean, default: false },
})
</script>

<template>
  <div class="sign-summary" :aria-live="presentation ? undefined : 'polite'">
    <p v-if="description" class="lab-feature-detail">{{ description }}</p>
    <table class="linear-sign-table" :class="{ 'lab-sign-table': !presentation }" aria-label="Tekentabel">
      <thead>
        <tr>
          <th scope="col">x</th>
          <th scope="col">x &lt; {{ zero }}</th>
          <th scope="col">x = {{ zero }}</th>
          <th scope="col">x &gt; {{ zero }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">f(x)</th>
          <td v-for="(sign, index) in [left, '0', right]" :key="index" :data-sign="sign">
            {{ sign === '-' ? '−' : sign }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.lab-sign-table {
  display: none;
  width: 100%;
  border-collapse: collapse;
  font-size: clamp(16px, 1.5vw, 23px);
  text-align: center;
  line-height: 1.15;
}
.lab-sign-table :is(th, td) {
  padding: .25em;
  border: 1px solid var(--abc-rule);
}
.lab-sign-table td { font-size: 1.2em; font-weight: 700 }
.lab-sign-table [data-sign="-"] { color: var(--color-presentation) }
.lab-sign-table [data-sign="+"] { color: var(--color-workbook) }
/* Bij weinig ruimte blijven de intervallen als korte tekst beschikbaar. */
@media (min-height: 620px) {
  .lab-sign-table { display: table }
  .sign-summary .lab-feature-detail { display: none }
}
</style>
