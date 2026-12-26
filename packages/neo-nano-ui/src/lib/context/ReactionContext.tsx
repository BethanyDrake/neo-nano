'use client'
import { Dictionary } from 'lodash'
import { createContext, PropsWithChildren, useContext, useMemo } from 'react'
import { CommentReactions } from '../serverFunctions/forum/getThreadReactions'
import { useQuery } from '@tanstack/react-query'
import { fetchThreadReactions, fetchThreadReactions_queryKey } from './fetchThreadReactions'

export const ReactionContext = createContext<{
  refresh: () => Promise<unknown>
  reactions: Dictionary<CommentReactions>
  initialLoad: boolean
}>({
  refresh: () => Promise.resolve(),
  reactions: {},
  initialLoad: false,
})

export const ReactionContextProvider = ({ threadId, children }: PropsWithChildren & { threadId: string }) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: fetchThreadReactions_queryKey(threadId),
    queryFn: () => fetchThreadReactions(threadId),
  })

  const value = useMemo(() => {
    return { reactions: data ?? {}, refresh: refetch, initialLoad: isLoading }
  }, [data, isLoading, refetch])

  return <ReactionContext.Provider value={value}>{children}</ReactionContext.Provider>
}

export const useCommentLikes = (commentId: string) => {
  const { reactions, refresh, initialLoad } = useContext(ReactionContext)

  return {
    initialLoad,
    likes: reactions[commentId]?.like ?? [],
    refresh,
  }
}
