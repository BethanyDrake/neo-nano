'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Breadcrumbs } from '../Breadcrumbs'
import { Column, Row } from '../layoutElements/flexLayouts'
import { getGroupCommentsQuery, getGroupDataQuery, getGroupMembersQuery, getGroupSummariesQuery } from './groupQueries'
import { MembersSection } from './MembersSection'
import { ExtendableIconButton } from '../buttons/ExtendableIconButton'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { joinGroup } from '../serverFunctions/groups/groupOperations'
import { CommentsSection } from './CommentsSection'
import { GutteredPage } from '../layoutElements/GutteredPage'

const breadcrumbItems = [{ href: '/groups', text: 'Groups' }]

export const GroupPage = ({ groupId }: { groupId: string }) => {
  const { data: groupData } = useQuery(getGroupDataQuery(groupId))
  const { title, description, isMyGroup } = groupData ?? { title: '', description: '', isMyGroup: false }
  const queryClient = useQueryClient()
  const { data: members } = useQuery(getGroupMembersQuery(groupId))

  const { data: comments } = useQuery(getGroupCommentsQuery(groupId))

  const { mutate: joinGroupMutation, isPending } = useMutation({
    mutationFn: () => joinGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries(getGroupMembersQuery(groupId))
      queryClient.invalidateQueries(getGroupSummariesQuery())
      queryClient.invalidateQueries(getGroupDataQuery(groupId))
    },
  })

  return (
    <GutteredPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        <h1>{title}</h1>
        <p>{description}</p>
        {!isMyGroup &&
          <ExtendableIconButton
            isLoading={isPending}
            text="Join Group"
            icon={faPlus}
            onClick={() => joinGroupMutation()}
          />
        
        }
        <Row style={{flexWrap: 'wrap'}}>
        <CommentsSection comments={comments ?? []} isMyGroup={isMyGroup} groupId={groupId} />
        <MembersSection members={members ?? []} />
        </Row>
      </Column>
    </GutteredPage>
  )
}
