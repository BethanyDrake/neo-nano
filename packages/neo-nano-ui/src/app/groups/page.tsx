import { GroupSummaryCard } from '@/lib/groups/GroupSummaryCard'
import { Column } from '@/lib/layoutElements/flexLayouts'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { CreateGroupModal } from '@/lib/modals/CreateGroupModal'
import { getGroupSummaries } from '@/lib/serverFunctions/groups/groupOperations'

import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Groups',
  description: 'Find your people',
}

const GroupsPage = async () => {
  const groups = await getGroupSummaries()
  return (
    <FullWidthPage>
      <Column>
        <h1>Groups</h1>
        <h2>My Groups</h2>
        <CreateGroupModal />
        <h2>All Groups</h2>
        {groups.map((groupSummary) => (
          <GroupSummaryCard key={groupSummary.id} {...groupSummary} />
        ))}
      </Column>
    </FullWidthPage>
  )
}

export default GroupsPage
