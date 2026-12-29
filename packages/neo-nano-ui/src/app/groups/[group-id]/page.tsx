import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { MembersSection } from '@/lib/groups/MembersSection'
import { Column } from '@/lib/layoutElements/flexLayouts'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { getGroupData, getGroupMembers } from '@/lib/serverFunctions/groups/groupOperations'

const breadcrumbItems = [{ href: '/groups', text: 'Groups' }]
  

const Page = async ({ params }: { params: Promise<{ 'group-id': string }> }) => {
  const groupId = (await params)['group-id']
  const {title, description} = await getGroupData(groupId)
  const members = await getGroupMembers(groupId)
  return (
    <FullWidthPage>
      
      <Column>
      <Breadcrumbs breadcrumbItems={breadcrumbItems} />
      <h1>{title}</h1>
      <p>{description}</p>
      <MembersSection members={members} />
      </Column>
    </FullWidthPage>
  )
}

export default Page