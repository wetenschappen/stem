// Gedeelde kaartmetadata van het ABC-bord, zonder Vue-componenten zodat Node dit direct kan lezen.
export const cardMeta = {
  recall: { medium: 'digital', label: 'Wat weet je nog?' },
  presentation: { medium: 'presentation' },
  paper: { medium: 'paper' },
  guided: { medium: 'digital' },
  exit: { medium: 'digital' },
  reflection: { medium: 'paper' },
}

export const cardKinds = Object.keys(cardMeta)
