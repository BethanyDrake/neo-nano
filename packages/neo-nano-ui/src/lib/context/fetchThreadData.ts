import { getThreadWithComments } from "../serverFunctions/forum/getThreadWithComments"

export const fetchThreadData_queryKey = (threadId: string, currentPage: number) => ['thread-with-comments', 'thread', threadId, 'page', currentPage]
export const fetchThreadData = async (threadId: string, currentPage: number) => {
  const response = await getThreadWithComments(threadId, currentPage)
      return {
        isLocked: !!response.removalStatus,
        totalComments: response.totalComments,
        commentCards: response.commentCardDataEntries,
      }
}
