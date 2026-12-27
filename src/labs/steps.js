// Stappen van een lab. De Vraag-stap bestaat alleen als de leskaart een prompt heeft.
export const labStepLabels = {
  'linear-function': {
    grafiek: 'Grafiek',
    vraag: 'Vraag',
    kenmerken: 'Kenmerken',
    tabel: 'Tabel',
  },
  'inverse-proportion': {
    grafiek: 'Grafiek',
    vraag: 'Vraag',
    verband: 'Verband',
    tabel: 'Tabel',
  },
}

export function labSteps(type, hasPrompt = false) {
  const labels = labStepLabels[type] ?? labStepLabels['linear-function']
  const ids = ['grafiek']
  if (hasPrompt) ids.push('vraag')
  ids.push(type === 'inverse-proportion' ? 'verband' : 'kenmerken', 'tabel')
  return ids.map(id => ({ id, label: labels[id] ?? id }))
}
