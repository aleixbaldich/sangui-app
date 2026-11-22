import test from 'node:test'
import assert from 'node:assert/strict'
import { avuiLocal, terminiDonacio } from './donacio.js'

test('el termini és de dos mesos de calendari i el compte es manté a zero si ja ha passat', () => {
  assert.deepEqual(terminiDonacio('2026-03-15', '2026-05-05'), { data: '2026-05-15', dies: 10 })
  assert.deepEqual(terminiDonacio('2026-03-15', '2026-05-15'), { data: '2026-05-15', dies: 0 })
  assert.deepEqual(terminiDonacio('2026-03-15', '2026-06-01'), { data: '2026-05-15', dies: 0 })
})

test('el termini es manté dins del mes de destí en anys normals i de traspàs', () => {
  assert.deepEqual(terminiDonacio('2025-12-31', '2026-02-27'), { data: '2026-02-28', dies: 1 })
  assert.deepEqual(terminiDonacio('2023-12-31', '2024-02-29'), { data: '2024-02-29', dies: 0 })
})

test('el recordatori rebutja dates futures, inexistents i mal formades', () => {
  assert.equal(terminiDonacio('2026-09-01', '2026-08-31'), null)
  assert.equal(terminiDonacio('2026-02-29', '2026-03-01'), null)
  assert.equal(terminiDonacio('29/02/2026', '2026-03-01'), null)
  assert.equal(terminiDonacio('', '2026-03-01'), null)
  assert.equal(avuiLocal(new Date(2026, 10, 2, 23, 55)), '2026-11-02')
})
