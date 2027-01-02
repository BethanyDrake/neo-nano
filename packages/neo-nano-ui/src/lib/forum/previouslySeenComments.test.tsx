import { renderHook } from '@testing-library/react'
import {
  setPreviouslySeenThreadComments,
  setPreviouslySeenTopicThreads,
  useThreadHasNewComments,
  useTopicHasNewActivity,
} from './previouslySeenComments'
import { addMinutes, subMinutes } from 'date-fns'

const createLocalStorageMock = () => {
  const store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
  }
}

const before = subMinutes(new Date(), 10)
const after = addMinutes(new Date(), 10)

const threadHasNew = (total: number, latest: Date | null) =>
  renderHook(() => useThreadHasNewComments('thread-1', total, latest)).result.current
const topicHasNew = (threads: number, comments: number, latest: string | null) =>
  renderHook(() => useTopicHasNewActivity('topic-1', threads, comments, latest)).result.current

describe('previouslySeenComments', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: createLocalStorageMock(),
      writable: true,
    })
  })

  test('nothing is new on the first visit', () => {
    expect(threadHasNew(7, before)).toBe(false)
    expect(topicHasNew(7, 40, before.toISOString())).toBe(false)
  })

  test('unopened threads and topics are new if active since the first visit', () => {
    threadHasNew(7, before)
    expect(threadHasNew(7, before)).toBe(false)
    expect(threadHasNew(8, after)).toBe(true)
    expect(topicHasNew(1, 1, after.toISOString())).toBe(true)
    expect(topicHasNew(0, 0, null)).toBe(false)
  })

  test('opened threads are new only if they have more comments', () => {
    setPreviouslySeenThreadComments('thread-1', 7)
    expect(threadHasNew(7, after)).toBe(false)
    expect(threadHasNew(8, after)).toBe(true)
  })

  test('opened topics are new if they have more threads or comments', () => {
    setPreviouslySeenTopicThreads('topic-1', 7, 40)
    expect(topicHasNew(7, 40, after.toISOString())).toBe(false)
    expect(topicHasNew(8, 40, after.toISOString())).toBe(true)
    expect(topicHasNew(7, 41, after.toISOString())).toBe(true)
  })
})
