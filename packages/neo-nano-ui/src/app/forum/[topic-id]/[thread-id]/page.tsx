import { ThreadPage } from './ThreadPage'
import { getThreadWithComments } from '@/lib/serverFunctions/forum/getThreadWithComments'
import { ThreadContextProvider } from '@/lib/context/ThreadContext'
import { ReactionContextProvider } from '@/lib/context/ReactionContext'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { fetchThreadData, fetchThreadData_queryKey } from '@/lib/context/fetchThreadData'
import { fetchThreadReactions, fetchThreadReactions_queryKey } from '@/lib/context/fetchThreadReactions'
import { redirect } from 'next/navigation'

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ 'thread-id': string }>
  searchParams: Promise<{ page?: string; comment?: string }>
}) {
  const threadId = (await params)['thread-id'] as string
  const { page, comment: targetCommentId } = await searchParams
  const initialPage = parseInt(page ?? '1')

  const { thread, category, topic } = await getThreadWithComments(threadId, initialPage)

  if (category.id === 'groups') {
    redirect('/forum')
  }

  const queryClient = new QueryClient()
  await Promise.allSettled([
    queryClient.fetchQuery({
      queryKey: fetchThreadData_queryKey(threadId, initialPage),
      queryFn: () => fetchThreadData(threadId, initialPage),
    }),
    queryClient.fetchQuery({
      queryKey: fetchThreadReactions_queryKey(threadId),
      queryFn: () => fetchThreadReactions(threadId),
    }),
  ])

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ReactionContextProvider threadId={thread.id}>
        <ThreadContextProvider threadId={threadId} initialPage={initialPage}>
          <ThreadPage thread={thread} topic={topic} category={category} targetCommentId={targetCommentId} />
        </ThreadContextProvider>
      </ReactionContextProvider>
    </HydrationBoundary>
  )
}
