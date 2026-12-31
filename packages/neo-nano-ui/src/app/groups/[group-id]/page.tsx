import { GroupPage } from '@/lib/groups/GroupPage'
import { getGroupCommentsInfinteQuery, getGroupDataQuery, getGroupMembersQuery } from '@/lib/groups/groupQueries'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'

const Page = async ({ params }: { params: Promise<{ 'group-id': string }> }) => {
  const groupId = (await params)['group-id']

  const queryClient = new QueryClient()
  await Promise.allSettled([
    queryClient.fetchQuery(getGroupDataQuery(groupId)),
    queryClient.fetchQuery(getGroupMembersQuery(groupId)),
    queryClient.prefetchInfiniteQuery(getGroupCommentsInfinteQuery(groupId))
  ])
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GroupPage groupId={groupId} />
    </HydrationBoundary>
  )
}

export default Page
