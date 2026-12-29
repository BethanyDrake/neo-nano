'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Breadcrumbs } from '../Breadcrumbs'
import { Column } from '../layoutElements/flexLayouts'
import { FullWidthPage } from '../layoutElements/FullWidthPage'
import { getGroupDataQuery, getGroupMembersQuery, getGroupSummariesQuery } from './groupQueries'
import { MembersSection } from './MembersSection'
import { ExtendableIconButton } from '../buttons/ExtendableIconButton'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { joinGroup } from '../serverFunctions/groups/groupOperations'

const breadcrumbItems = [{ href: '/groups', text: 'Groups' }]
export const GroupPage = ({ groupId }: { groupId: string }) => {
  const { data: groupData } = useQuery(getGroupDataQuery(groupId))
  const { title, description, isMyGroup } = groupData ?? { title: '', description: '', isMyGroup: false }
  const queryClient = useQueryClient()
  const { data: members } = useQuery(getGroupMembersQuery(groupId))

  const { mutate: joinGroupMutation, isPending } = useMutation({
    mutationFn: () => joinGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries(getGroupMembersQuery(groupId))
      queryClient.invalidateQueries(getGroupSummariesQuery())
    },
  })

  return (
    <FullWidthPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        <h1>{title}</h1>
        <p>{description}</p>
        {isMyGroup ? <ExtendableIconButton
          isLoading={isPending}
          text="Comment"
          icon={faPlus}
          onClick={() => console.log("comment")}
        /> :
        <ExtendableIconButton
          isLoading={isPending}
          text="Join Group"
          icon={faPlus}
          onClick={() => joinGroupMutation()}
        />}
        <MembersSection members={members ?? []} />
      </Column>
    </FullWidthPage>
  )
}
