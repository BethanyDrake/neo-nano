'use client'

import { useSyncExternalStore } from 'react'

const PREVIOUSLY_SEEN_THREAD_COMMENTS = `previously-seen-thread-comments`
const PREVIOUSLY_SEEN_TOPIC_THREADS = 'previously-seen-topic-threads'
// When this browser first saw the forum. Anything older than this isn't "new", it's just unread.
const FIRST_FORUM_VISIT = 'first-forum-visit'

const getLocalStorageObject = (key: string) => {
  try {
    const s = window.localStorage.getItem(key)
    return s ? JSON.parse(s) : {}
  } catch {
    return {}
  }
}

const setLocalStorageObject = (key: string, object: Record<string, unknown>) => {
  window.localStorage.setItem(key, JSON.stringify(object))
}

export const setPreviouslySeenThreadComments = (threadId: string, numberOfComments: number) => {
  setLocalStorageObject(PREVIOUSLY_SEEN_THREAD_COMMENTS, {
    ...getLocalStorageObject(PREVIOUSLY_SEEN_THREAD_COMMENTS),
    [threadId]: numberOfComments,
  })
}

export const setPreviouslySeenTopicThreads = (topicId: string, threads: number, comments: number) => {
  setLocalStorageObject(PREVIOUSLY_SEEN_TOPIC_THREADS, {
    ...getLocalStorageObject(PREVIOUSLY_SEEN_TOPIC_THREADS),
    [topicId]: { threads, comments },
  })
}

const isAfterFirstVisit = (latest: Date | string | null): boolean => {
  const firstVisit = getLocalStorageObject(FIRST_FORUM_VISIT).at
  if (!latest || !firstVisit) return false
  return new Date(latest).getTime() > firstVisit
}

const recordFirstVisit = () => {
  if (!getLocalStorageObject(FIRST_FORUM_VISIT).at) {
    setLocalStorageObject(FIRST_FORUM_VISIT, { at: Date.now() })
  }
  return () => {}
}

const useClientValue = (getValue: () => boolean) => useSyncExternalStore(recordFirstVisit, getValue, () => false)

/** True if there are comments since this thread was last opened, or since the first forum visit if it never was. */
export const useThreadHasNewComments = (threadId: string, totalComments: number, latest: Date | string | null) =>
  useClientValue(() => {
    const seen = getLocalStorageObject(PREVIOUSLY_SEEN_THREAD_COMMENTS)[threadId]
    return seen === undefined ? isAfterFirstVisit(latest) : totalComments > seen
  })

/** True if there is activity since this topic was last opened, or since the first forum visit if it never was. */
export const useTopicHasNewActivity = (
  topicId: string,
  totalThreads: number,
  totalComments: number,
  latest: Date | string | null,
) =>
  useClientValue(() => {
    const seen = getLocalStorageObject(PREVIOUSLY_SEEN_TOPIC_THREADS)[topicId]
    return seen === undefined
      ? isAfterFirstVisit(latest)
      : totalThreads > seen.threads || totalComments > seen.comments
  })
