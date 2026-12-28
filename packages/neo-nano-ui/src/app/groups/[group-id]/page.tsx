import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { Column } from '@/lib/layoutElements/flexLayouts'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { getGroupData } from '@/lib/serverFunctions/groups/groupOperations'

const breadcrumbItems = [{ href: '/groups', text: 'Groups' }]
  

const GroupsPage = async ({ params }: { params: Promise<{ 'group-id': string }> }) => {
  const groupId = (await params)['group-id']
  const {title, description} = await getGroupData(groupId)
  return (
    <FullWidthPage>
      
      <Column>
      <Breadcrumbs breadcrumbItems={breadcrumbItems} />
      <h1>{title}</h1>
      <p>{description}</p>
      </Column>
    </FullWidthPage>
  )
}

export default GroupsPage