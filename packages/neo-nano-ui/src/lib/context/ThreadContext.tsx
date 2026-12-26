'use client'
import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react'
import { CommentCardDataEntry } from '../commentCards/CommentCard'
import { COMMENTS_PER_PAGE } from '../misc'
import { addThreadComment } from '../serverFunctions/forum/addThreadComment'
import { getThreadWithComments } from '../serverFunctions/forum/getThreadWithComments'
import { networkErrorToast } from '../layoutElements/networkErrorToast'
import { useMutation, useQuery } from '@tanstack/react-query'

type MutateFn = (
  { plainText, richText }: { plainText: string; richText: string },
  { onSuccess }: { onSuccess: () => void },
) => void

export const ThreadContext = createContext<{
  updateCommentsData: () => Promise<unknown>
  commentsData: CommentCardDataEntry[]
  onPageChange: (n: number) => Promise<void>
  currentPage: number
  totalComments: number
  isLoading: boolean
  isLocked: boolean
  postComment: MutateFn
}>({
  updateCommentsData: () => Promise.resolve(),
  commentsData: [],
  onPageChange: () => Promise.resolve(),
  postComment: () => {},
  currentPage: 0,
  totalComments: 0,
  isLoading: false,
  isLocked: false,
})

export const useThreadContext = () => useContext(ThreadContext)

export const ThreadContextProvider = ({
  initialComments,
  children,
  threadId,
  initialTotalComments,
  initialIsLocked,
  initialPage,
}: PropsWithChildren & {
  initialTotalComments: number
  initialComments: CommentCardDataEntry[]
  threadId: string
  initialIsLocked: boolean
  initialPage?: number
}) => {
  const [currentPage, setCurrentPage] = useState(initialPage ?? 1)

  const { data, refetch, isFetching } = useQuery({
    queryKey: ['thread-with-comments', currentPage],
    placeholderData: currentPage === 1 ? {isLocked: initialIsLocked, commentCards: initialComments, totalComments: initialTotalComments}: undefined,
    queryFn: async () => {
      const response = await getThreadWithComments(threadId, currentPage)
      return {
        isLocked: !!response.removalStatus,
        totalComments: response.totalComments,
        commentCards: response.commentCardDataEntries,
      }
    },
    refetchOnMount: true,
  })

  const { isLocked, commentCards, totalComments } = data ?? {isLocked: false, commentCards: [], totalComments: 0}

  const onPageChange = useCallback(async (page: number) => {
    setCurrentPage(page)
  }, [])

  const { mutate: postComment, isPending: isPostingComment } = useMutation({
    // add comment, then go to the last page
    mutationFn: async ({ plainText, richText }: { plainText: string; richText: string }) => {
      const {totalComments} = await addThreadComment(threadId, plainText, richText)
      return totalComments
    },
    onSuccess: (totalComments, _1, _2, { client }) => {
      const newLastPage = Math.ceil((totalComments) / COMMENTS_PER_PAGE)
      console.log({ newLastPage })
      client.invalidateQueries({ queryKey: ['thread-with-comments', newLastPage] })
      setCurrentPage(newLastPage)
    },
    onError: () => networkErrorToast('failed to post comment.'),
  })

  const value = useMemo(() => {
    return {
      updateCommentsData: refetch,
      commentsData: commentCards,
      currentPage,
      onPageChange,
      totalComments,
      isLoading: isFetching || isPostingComment,
      postComment,
      isLocked,
    }
  }, [
    refetch,
    commentCards,
    currentPage,
    onPageChange,
    totalComments,
    isFetching,
    isPostingComment,
    postComment,
    isLocked,
  ])

  return <ThreadContext value={value}>{children}</ThreadContext>
}
