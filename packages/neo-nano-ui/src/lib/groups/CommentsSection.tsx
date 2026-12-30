import { useMutation, useQueryClient } from '@tanstack/react-query'
import { LeftRow } from '../layoutElements/flexLayouts'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { addGroupComment, GroupComment } from '../serverFunctions/groups/groupCommentOperations'

import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import { GroupCommentForm } from './GroupCommentForm'
import { getGroupCommentsQuery } from './groupQueries'

import { PropsWithChildren } from "react"

const ScrollContainer = ({children}: PropsWithChildren) => {
    return <div style={{maxHeight:'300px', overflow: 'scroll'}}>{children}<div ref={(node) => node?.scrollIntoView({behavior: 'smooth'})} /></div>
}

export const CommentsSection = ({
  comments,
  isMyGroup,
  groupId,
}: {
  comments: GroupComment[]
  isMyGroup: boolean
  groupId: string
}) => {
  const queryClient = useQueryClient()
  const { mutateAsync: addCommentMutation, isPending } = useMutation({
    mutationFn: ({ commentText }: { commentText: string }) => {
      return addGroupComment(groupId, commentText)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(getGroupCommentsQuery(groupId))
    },
  })
  return (
    <div className={layoutElements.Card} style={{ minWidth: '300px', flexGrow: 2, maxWidth: 'unset' }}>
      <h2>Chat</h2>
      <ScrollContainer>
      {comments.map(({ text, id, displayName, author }) => (
        <LeftRow key={id}>
          <AuthorLink displayName={displayName} id={author} suffix=":" />
          {text}
        </LeftRow>
      ))}
      </ScrollContainer>
      <GroupCommentForm isDisabled={!isMyGroup} onSubmit={addCommentMutation} isPending={isPending}/>
    </div>
  )
}
