import { computed, nextTick, ref, toValue } from 'vue'

export function lessonCardOrder(phases) {
  return (phases ?? []).flatMap(phase => phase.cards ?? [])
}

export function useBoardNavigation({ lesson, heading, openGoals }) {
  const lessonData = computed(() => toValue(lesson))
  const order = computed(() => lessonCardOrder(lessonData.value.phases))
  const phaseRows = computed(() => 1 + Math.max(0, ...lessonData.value.phases.map(phase => phase.cards.length)))
  const stage = ref(null)
  const active = computed(() => order.value.find(card => card.id === stage.value))
  const isTicket = computed(() => ['recall', 'exit'].includes(active.value?.kind))
  const phase = computed(() => lessonData.value.phases.find(item => item.cards.includes(active.value)))
  const index = computed(() => order.value.indexOf(active.value))
  const previous = computed(() => index.value > 0 ? order.value[index.value - 1] : null)
  const next = computed(() => index.value >= 0 ? order.value[index.value + 1] ?? null : null)
  const presentationOpen = ref(false)
  const presentationCard = ref(null)
  const revealed = ref(false)

  function resetActivity() {
    revealed.value = false
  }
  async function settle(focusHeading) {
    await nextTick()
    const headingElement = heading?.()
    if (focusHeading) headingElement?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    headingElement?.closest('main')?.scrollTo(0, 0)
  }
  async function go(card) {
    if (card?.kind === 'reflection') {
      // Ook na het exitticket sluit het doelenvenster terug naar de kaart op het bord.
      if (active.value) await go(null)
      document.getElementById(`abc-card-${card.id}`)?.focus()
      openGoals?.(true)
      return
    }
    resetActivity()
    if (card?.kind === 'presentation') {
      presentationCard.value = card
      presentationOpen.value = true
      await settle(false)
      return
    }
    presentationCard.value = null
    stage.value = card?.id ?? null
    await settle(true)
  }
  async function closePresentation() {
    if (!presentationOpen.value) return
    presentationOpen.value = false
    presentationCard.value = null
    stage.value = null
    resetActivity()
    await settle(true)
  }

  return {
    order, phaseRows, active, isTicket, phase, index, previous, next,
    presentationOpen, presentationCard, revealed, go, closePresentation,
  }
}
