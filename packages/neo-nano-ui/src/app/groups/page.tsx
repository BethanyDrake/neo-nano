import { CreateGroupModal } from '@/lib/modals/CreateGroupModal'
import { getGroupSummaries } from '@/lib/serverFunctions/groups/groupOperations'
import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Groups',
  description: "Find your people"
}


const GroupsPage = async () => {
  const groups = await getGroupSummaries()
  return (
    <>
    <h1>Groups</h1>
    <CreateGroupModal />
    {groups.map(({title, id}) => 
      <div key={id}>{title}</div>
    )}
    </>
  )
}

export default GroupsPage
