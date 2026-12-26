'use client'
import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react'
import { CommentCardDataEntry } from '../commentCards/CommentCard'
import { COMMENTS_PER_PAGE } from '../misc'
import { addThreadComment } from '../serverFunctions/forum/addThreadComment'
import { getThreadWithComments } from '../serverFunctions/forum/getThreadWithComments'
import { toast } from 'react-toastify'

export const postErrorToast = ()=> toast(
        <div>
          <strong>Error: failed to post comment.</strong>
          <p>Refresh the page or check your internet connection before trying again. </p>
        </div>,
        { position: 'bottom-center', hideProgressBar: true, type: 'error', closeOnClick: true, autoClose: false },
      )

export const ThreadContext = createContext<{
  updateCommentsData: () => Promise<void>
  commentsData: CommentCardDataEntry[]
  onPageChange: (n: number) => Promise<void>
  currentPage: number
  totalComments: number
  isLoading: boolean
  isLocked: boolean
  postComment: (plainText: string, richText: string, onSuccess: ()=> void) => Promise<void>
}>({
  updateCommentsData: () => Promise.resolve(),
  commentsData: [],
  onPageChange: () => Promise.resolve(),
  postComment: () => Promise.resolve(),
  currentPage: 0,
  totalComments: 0,
  isLoading: false,
  isLocked: false
})

export const useThreadContext = () => useContext(ThreadContext)

export const ThreadContextProvider = ({
  initialComments,
  children,
  threadId,
  initialTotalComments,
  initialIsLocked,
  initialPage

}: PropsWithChildren & { initialTotalComments: number; initialComments: CommentCardDataEntry[]; threadId: string, initialIsLocked: boolean, initialPage?: number }) => {
  const [totalComments, setTotalComments] = useState(initialTotalComments)
  const [commentCards, setComments] = useState<CommentCardDataEntry[]>(initialComments)
  const [currentPage, setCurrentPage] = useState(initialPage ?? 1)
  const [isLoading, setIsLoading] = useState(false)
  const [isLocked, setIsLocked] = useState(initialIsLocked)

  const _update = useCallback(
    async (page: number) => {
      setIsLoading(true)
      const response = await getThreadWithComments(threadId, page)
      setComments(response.commentCardDataEntries)
      setTotalComments(response.totalComments)
      setIsLocked(!!response.removalStatus)
      setIsLoading(false)
  
    },
    [threadId],
  )
  const onPageChange = useCallback(
    async (page: number) => {
      setCurrentPage(page)
      _update(page)
    },
    [_update],
  )

  const postComment = useCallback(async (plainText: string, richText: string, onSuccess: () => void) => {
    // add comment, then go to the last page
    setIsLoading(true)
    try {
      await addThreadComment(threadId, plainText, richText)
      const newLastPage = Math.ceil((totalComments + 1) / COMMENTS_PER_PAGE)
      onPageChange(newLastPage)
      onSuccess()
    } catch (error) {
      console.error(error)
      postErrorToast()
    }finally {
      setIsLoading(false)
    }
   
  }, [onPageChange, threadId, totalComments])


  const updateComments = useCallback(async () => {
    return _update(currentPage)
  }, [_update, currentPage])

  const value = useMemo(() => {
    return { updateCommentsData: updateComments, commentsData: commentCards, currentPage, onPageChange, totalComments, isLoading, postComment, isLocked }
  }, [commentCards, updateComments, onPageChange, currentPage, totalComments, isLoading, postComment, isLocked])

  return <ThreadContext value={value}>{children}</ThreadContext>
}
