// Alleen openbare lesmetadata. De eerste combinatie is schoolonafhankelijk.
export const classes = [{ id: 'demoklas', label: 'Demoklas' }]
export const subjects = [{ id: 'fysica', label: 'Fysica' }]

export const lessons = [
  {
    id: 'druk-en-volume',
    title: 'Druk en volume',
    label: 'Voorbeeldles',
    subjectId: 'fysica',
    classIds: ['demoklas'],
    path: 'lessen/druk-en-volume/',
    guidedPath: 'leerpaden/boyle/',
    load: async () => import('../lessons/boyle.js'),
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
