// Alleen openbare lesmetadata. De eerste combinatie is schoolonafhankelijk.
export const classes = [{ id: 'demoklas', label: 'Demoklas' }]
export const subjects = [{ id: 'fysica', label: 'Fysica' }, { id: 'wiskunde', label: 'Wiskunde' }]

export const lessons = [
  {
    id: 'druk-en-volume',
    title: 'Druk en volume',
    label: 'Voorbeeldles',
    subjectId: 'fysica',
    classIds: ['demoklas'],
    path: 'lessen/druk-en-volume/',
    load: async () => import('../lessons/boyle.js'),
  },
  {
    id: 'eerstegraadsfuncties',
    title: 'Eerstegraadsfuncties',
    label: '3e jaar · f(x) = ax + b',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    path: 'lessen/eerstegraadsfuncties/',
    load: async () => import('../lessons/eerstegraadsfuncties.js'),
  },
]

export function readSelection(search) {
  const query = new URLSearchParams(search)
  return {
    group: classes.find(item => item.id === query.get('klas')),
    subject: subjects.find(item => item.id === query.get('vak')),
  }
}

export function lessonsFor(classId, subjectId) {
  return lessons.filter(lesson => lesson.subjectId === subjectId && lesson.classIds.includes(classId))
}
