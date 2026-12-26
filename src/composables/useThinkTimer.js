import { computed, getCurrentScope, onScopeDispose, ref, toValue } from 'vue'

export function useThinkTimer(duration) {
  const total = computed(() => toValue(duration) ?? 40)
  const secondsLeft = ref(total.value)
  const running = ref(false)
  const started = ref(false)
  let timer

  const status = computed(() => {
    if (running.value) return 'Denktijd loopt'
    if (secondsLeft.value === 0) return 'Denktijd voorbij'
    return started.value ? 'Denktijd gepauzeerd' : 'Denktijd'
  })
  const clock = computed(() => `${Math.floor(secondsLeft.value / 60)}:${String(secondsLeft.value % 60).padStart(2, '0')}`)
  const progress = computed(() => `${secondsLeft.value / total.value * 100}%`)

  function stop() {
    clearInterval(timer)
    running.value = false
  }
  function reset() {
    stop()
    started.value = false
    secondsLeft.value = total.value
  }
  function toggle() {
    if (running.value) return stop()
    if (secondsLeft.value === 0) reset()
    const end = Date.now() + secondsLeft.value * 1000
    started.value = true
    running.value = true
    timer = setInterval(() => {
      secondsLeft.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      if (secondsLeft.value === 0) stop()
    }, 100)
  }

  if (getCurrentScope()) onScopeDispose(stop)
  return { total, secondsLeft, running, started, status, clock, progress, toggle, reset, stop }
}
