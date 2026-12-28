'use client'
import { useQuery } from '@tanstack/react-query'
import { Column } from '../layoutElements/flexLayouts'
import { FullWidthPage } from '../layoutElements/FullWidthPage'
import { CreateGroupModal } from '../modals/CreateGroupModal'
import { getGroupSummariesQuery } from './getGroupSummariesQuery'
import { GroupSummary } from '../serverFunctions/groups/groupOperations'
import { GroupSummaryCard } from './GroupSummaryCard'

export const GroupsPage = () => {

  const { data: groups } = useQuery({ ...getGroupSummariesQuery(), initialData: [] as GroupSummary[] })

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
