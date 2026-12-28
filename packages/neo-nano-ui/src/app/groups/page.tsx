import { getGroupSummariesQuery } from '@/lib/groups/getGroupSummariesQuery'
import { GroupsPage } from '@/lib/groups/GroupsPage'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'

import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Groups',
  description: 'Find your people',
}

const Page = async () => {
   const queryClient = new QueryClient()
   await queryClient.fetchQuery(getGroupSummariesQuery())


  return (
      <HydrationBoundary state={dehydrate(queryClient)}><GroupsPage /></HydrationBoundary>
  )
}

export default Page
