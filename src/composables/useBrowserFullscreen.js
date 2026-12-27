// Eén lopende fullscreen-aanvraag tegelijk. Zo weten een presentatie en het
// lesbord wie de fullscreen heeft aangevraagd en kan een sluitende presentatie
// nooit een fullscreen uitzetten die elders (bijv. handmatig) werd gestart.
let pendingEnter = null

// Geeft `true` terug wanneer déze aanroep de fullscreenmodus voor het
// document heeft aangezet. Bij een al actieve fullscreen, een gelijktijdige
// aanvraag van elders, een niet-ondersteunde browser of een geweigerde
// aanvraag is het resultaat `false`: de aanroeper mag die fullscreen dan niet
// als de zijne behandelen.
export async function enterBrowserFullscreen() {
  if (document.fullscreenElement || !document.documentElement.requestFullscreen) return false
  if (pendingEnter) {
    await pendingEnter
    return false
  }

  let request
  try {
    request = document.documentElement.requestFullscreen()
  } catch (error) {
    console.warn('[Fullscreen] Could not enter browser fullscreen mode', error)
    return false
  }

  pendingEnter = request.then(
    () => document.fullscreenElement === document.documentElement,
    error => {
      console.warn('[Fullscreen] Could not enter browser fullscreen mode', error)
      return false
    }
  ).finally(() => { pendingEnter = null })

  return pendingEnter
}

export async function exitBrowserFullscreen() {
  if (!document.fullscreenElement || !document.exitFullscreen) return false

  try {
    await document.exitFullscreen()
    return true
  } catch (error) {
    console.warn('[Fullscreen] Could not exit browser fullscreen mode', error)
    return false
  }
}
