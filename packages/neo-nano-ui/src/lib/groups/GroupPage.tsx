'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Breadcrumbs } from '../Breadcrumbs'
import { Column } from '../layoutElements/flexLayouts'
import { FullWidthPage } from '../layoutElements/FullWidthPage'
import { getGroupCommentsQuery, getGroupDataQuery, getGroupMembersQuery, getGroupSummariesQuery } from './groupQueries'
import { MembersSection } from './MembersSection'
import { ExtendableIconButton } from '../buttons/ExtendableIconButton'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { joinGroup } from '../serverFunctions/groups/groupOperations'
import { addGroupComment } from '../serverFunctions/groups/groupCommentOperations.test'
import { GroupCommentForm } from './GroupCommentForm'
import { CommentsSection } from './CommentsSection'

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
    },
  })

  const { mutate: addCommentMutation } = useMutation({
    mutationFn: ({ commentText }: { commentText: string }) => {
      console.log("addCommentMutation")
      return addGroupComment(groupId, commentText)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(getGroupCommentsQuery(groupId))
    },
  })

  return (
    <FullWidthPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        <h1>{title}</h1>
        <p>{description}</p>
        <CommentsSection comments={comments ?? []} />
        {isMyGroup ? (
          <GroupCommentForm onSubmit={addCommentMutation} />
        ) : (
          <ExtendableIconButton
            isLoading={isPending}
            text="Join Group"
            icon={faPlus}
            onClick={() => joinGroupMutation()}
          />
        )}
        <MembersSection members={members ?? []} />
      </Column>
    </FullWidthPage>
  )
}
