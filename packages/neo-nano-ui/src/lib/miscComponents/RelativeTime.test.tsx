import { formatRelativeTime } from './RelativeTime'

describe('formatRelativeTime', () => {
  const now = new Date(2026, 10, 20, 12, 0, 0)
  test.each([
    [new Date(2026, 10, 20, 11, 59, 30), 'just now'],
    [new Date(2026, 10, 20, 12, 0, 5), 'just now'],
    [new Date(2026, 10, 20, 11, 55), '5 minutes ago'],
    [new Date(2026, 10, 20, 11, 0), '1 hour ago'],
    [new Date(2026, 10, 18, 12, 0), '2 days ago'],
    [new Date(2026, 10, 13, 13, 0), '6 days ago'],
    [new Date(2026, 10, 1, 12, 0), '1 Nov 2026'],
  ])('%s', (date, expected) => {
    expect(formatRelativeTime(date, now)).toEqual(expected)
  })
})
