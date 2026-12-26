import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { lessonAt } from '../src/data/lesson-entry.js'
import { secondLesson } from './fixtures/second-lesson.js'

test('De URL kiest het juiste bord of leerpad, ook met de testles vooraan', () => {
  const entries = [secondLesson, ...lessons]
  for (const entry of entries) {
    for (const field of ['path', 'guidedPath']) {
      if (!entry[field]) continue
      const url = `/stem/${entry[field]}`
      for (const pathname of [url, `${url}index.html`, url.slice(0, -1)]) {
        assert.equal(lessonAt(entries, field, pathname, '/stem/'), entry, pathname)
      }
      const other = field === 'path' ? 'guidedPath' : 'path'
      assert.equal(lessonAt(entries, other, url, '/stem/'), undefined)
      assert.equal(lessonAt(entries, field, url, '/andere-site/'), undefined)
    }
  }
  assert.equal(lessonAt(entries, 'path', '/stem/lessen/onbekend/', '/stem/'), undefined)
  assert.equal(lessonAt(entries, 'guidedPath', '/stem/', '/stem/'), undefined)
})
