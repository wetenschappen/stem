// Gedeelde kaartmetadata van het ABC-bord, zonder Vue-componenten zodat Node dit direct kan lezen.
export const cardMeta = {
  recall: { medium: 'digital', label: 'Wat weet je nog?' },
  presentation: { medium: 'presentation', label: 'Presentatie' },
  paper: { medium: 'paper', label: 'Oefeningen' },
  guided: { medium: 'digital' },
  lab: { medium: 'digital', label: 'Leerlab' },
  exit: { medium: 'digital', label: 'Exitticket' },
  reflection: { medium: 'paper', label: 'Doelen bereikt?' },
}

export const cardKinds = Object.keys(cardMeta)
