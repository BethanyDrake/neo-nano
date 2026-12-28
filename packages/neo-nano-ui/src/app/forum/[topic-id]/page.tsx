import TopicPage from './TopicPage'
import { auth0 } from '@/lib/auth0'
import { TopicContextProvider } from '@/lib/context/TopicContext'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { getThreadSummariesQueryFunction, getTopicQueryFunction } from '@/lib/context/fetchTopicData'
import { redirect } from 'next/navigation'

export default async function Page({ params }: { params: Promise<{ 'topic-id': string }> }) {
  const topicId = (await params)['topic-id'] as string
  const queryClient = new QueryClient()
  const [session, { topic, category }] = await Promise.all([
    auth0.getSession(),
    queryClient.fetchQuery(getTopicQueryFunction(topicId)),
  ])

  if (category.id === 'groups') {
    redirect('/forum')
  }

  await Promise.allSettled([queryClient.fetchQuery(getThreadSummariesQueryFunction(topicId, 1))])

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TopicContextProvider topicId={topicId}>
        <TopicPage topic={topic} category={category} isLoggedIn={!!session} />
      </TopicContextProvider>
    </HydrationBoundary>
  )
}
