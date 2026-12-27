'use client'
import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react'
import { createThread as _createThread, CreateThreadPayload } from '../serverFunctions/forum/createThread'
import { ThreadSummary } from '../serverFunctions/forum/getThreads'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { networkErrorToast } from '../layoutElements/networkErrorToast'
import { getThreadSummariesQueryFunction, getTopicQueryFunction } from './fetchTopicData'

export const TopicContext = createContext<{
  threadsData: ThreadSummary[]
  onPageChange: (n: number) => void
  currentPage: number
  totalThreads: number
  totalComments: number
  isLoading: boolean
  topicId: string
  createThread: (payload: Omit<CreateThreadPayload, 'topic'>, onSuccess: () => void) => Promise<void>
}>({
  threadsData: [],
  onPageChange: () => {},
  createThread: () => Promise.resolve(),
  currentPage: 0,
  totalThreads: 0,
  totalComments: 0,
  isLoading: false,
  topicId: '',
})

export const useTopicContext = () => useContext(TopicContext)

export const TopicContextProvider = ({
  children,
  topicId,
}: PropsWithChildren & {
  topicId: string
}) => {
  const [currentPage, setCurrentPage] = useState(1)
  const queryClient = useQueryClient()

  const { data: topicData } = useQuery(getTopicQueryFunction(topicId))
  const { totalThreads, totalComments } = topicData ? topicData.topic : { totalComments: 0, totalThreads: 0 }

  const { data, isLoading } = useQuery(getThreadSummariesQueryFunction(topicId, currentPage))

  const createThread = useCallback(
    async (payload: Omit<CreateThreadPayload, 'topic'>, onSuccess: () => void) => {
      try {
        await _createThread({
          ...payload,
          topic: topicId,
        })
        queryClient.invalidateQueries({ queryKey: ['topic-threads', topicId] })
        queryClient.invalidateQueries(getTopicQueryFunction(topicId))
        setCurrentPage(1)
        document.body.scrollTop = document.documentElement.scrollTop = 0
        onSuccess()
      } catch {
        networkErrorToast('failed to create thread.')
      }
    },
    [topicId, queryClient],
  )

  const value = useMemo(() => {
    return {
      topicId,
      threadsData: data ?? [],
      currentPage,
      onPageChange: setCurrentPage,
      totalThreads,
      totalComments,
      isLoading,
      createThread,
    }
  }, [topicId, data, currentPage, totalThreads, totalComments, isLoading, createThread])

  return <TopicContext value={value}>{children}</TopicContext>
}
