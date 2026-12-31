import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { LeftRow } from '../layoutElements/flexLayouts'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { addGroupComment, GroupComment } from '../serverFunctions/groups/groupCommentOperations'

import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import { GroupCommentForm } from './GroupCommentForm'
import { getGroupCommentsInfinteQuery } from './groupQueries'

import { PropsWithChildren, RefObject, useRef } from 'react'
import { TextButton } from '../buttons/BasicButton'

const ScrollContainer = ({
  children,
  loadPrevious,
  hasMore,
  scrollToBottomRef
  
}: PropsWithChildren & { loadPrevious: () => void; hasMore: boolean,  scrollToBottomRef: RefObject<HTMLDivElement | null>  }) => {
  return (
    <div style={{ maxHeight: '100px', display: 'flex', flexDirection: 'column-reverse', overflowY: 'auto' }}>
      <div ref={scrollToBottomRef}/>
      {children}
      {hasMore && <TextButton buttonProps={{ onClick: loadPrevious }}>Load previous</TextButton>}
    </div>
  )
}

export const CommentsSection = ({
  isMyGroup,
  groupId,
}: {
  isMyGroup: boolean
  groupId: string
}) => {
  const queryClient = useQueryClient()

  const ref = useRef<HTMLDivElement>(null)

  const {
    data: commentPages,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery(getGroupCommentsInfinteQuery(groupId))

  const comments = commentPages?.pages.flat() as GroupComment[]
  const { mutateAsync: addCommentMutation, isPending } = useMutation({
    mutationFn: ({ commentText }: { commentText: string }) => {
      return addGroupComment(groupId, commentText)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(getGroupCommentsInfinteQuery(groupId))
      ref.current?.scrollIntoView()
    },
  })

  return (
    <div className={layoutElements.Card} style={{ minWidth: '300px', flexGrow: 2, maxWidth: 'unset' }}>
      <h2>Chat</h2>
      <ScrollContainer loadPrevious={() => fetchNextPage()} hasMore={hasNextPage} scrollToBottomRef={ref} >
        {comments?.map(({ text, id, displayName, author }) => (
          <LeftRow key={id}>
            <AuthorLink displayName={displayName} id={author} suffix=":" />
            {text}
          </LeftRow>
        ))}
      </ScrollContainer>
      <GroupCommentForm isDisabled={!isMyGroup} onSubmit={addCommentMutation} isPending={isPending} />
    </div>
  )
}
