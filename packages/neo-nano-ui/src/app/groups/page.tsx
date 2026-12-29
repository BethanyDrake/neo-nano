import { getGroupSummariesQuery, getMyGroupsQuery } from '@/lib/groups/groupQueries'
import { GroupsPage } from '@/lib/groups/GroupsPage'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'

import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Groups',
  description: 'Find your people',
}

const Page = async () => {
   const queryClient = new QueryClient()
   await Promise.allSettled([queryClient.fetchQuery(getGroupSummariesQuery()), queryClient.fetchQuery(getMyGroupsQuery())])

  return (
      <HydrationBoundary state={dehydrate(queryClient)}><GroupsPage /></HydrationBoundary>
  )
}

export default Page
