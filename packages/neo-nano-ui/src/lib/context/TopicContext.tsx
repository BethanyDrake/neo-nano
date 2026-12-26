'use client'
import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react'
import { createThread as _createThread, CreateThreadPayload } from '../serverFunctions/forum/createThread'
import { getThreadSummaries, ThreadSummary } from '../serverFunctions/forum/getThreads'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

export const postErrorToast = () =>
  toast(
    <div>
      <strong>Error: failed to create thread.</strong>
      <p>Refresh the page or check your internet connection before trying again. </p>
    </div>,
    { position: 'bottom-center', hideProgressBar: true, type: 'error', closeOnClick: true, autoClose: false },
  )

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
  totalThreads,
  totalComments,
  topicId,
  initialThreads,
}: PropsWithChildren & {
  topicId: string
  totalThreads: number
  totalComments: number
  initialThreads: ThreadSummary[]
}) => {
  const [currentPage, setCurrentPage] = useState(1)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['topic-threads', topicId, currentPage],
    queryFn: () => getThreadSummaries(topicId, currentPage),
    placeholderData: initialThreads,
  })

  const createThread = useCallback(
    async (payload: Omit<CreateThreadPayload, 'topic'>, onSuccess: () => void) => {
      try {
        await _createThread({
          ...payload,
          topic: topicId,
        })
        queryClient.invalidateQueries({ queryKey: ['topic-threads', topicId] })
        setCurrentPage(1)
        onSuccess()
      } catch {
        postErrorToast()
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
