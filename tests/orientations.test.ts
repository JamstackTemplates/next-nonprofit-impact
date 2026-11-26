import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orientationDate, upcomingOrientations } from '../lib/orientations.ts';

test('orientation dates are retained through their local day, across UTC midnight', () => {
  const zone = 'America/New_York';
  const schedule = [
    { id: 'first', date: '2026-12-05', start: '10:00', end: '11:30' },
    { id: 'next', date: '2026-12-09', start: '18:00', end: '19:30' },
  ];
  const at = (instant: string) => upcomingOrientations(new Date(instant), zone, schedule).map(item => item.id);
  assert.deepEqual(at('2026-12-06T04:59:00Z'), ['first', 'next']);
  assert.deepEqual(at('2026-12-06T05:00:00Z'), ['next']);
  assert.deepEqual(at('2026-12-10T05:00:00Z'), []);
  assert.equal(orientationDate(schedule[0].date), 'Saturday, December 5, 2026');
});
