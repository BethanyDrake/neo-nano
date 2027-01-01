import { BasicButton, LoadingButton } from '../buttons/BasicButton'
import { Row } from '../layoutElements/flexLayouts'
import { useThreadContext } from '../context/ThreadContext'
import { deleteComment } from '../serverFunctions/forum/commentOperations'
import { useCommentActionContext, useCommentCardContext } from './CommentCard'

export const DeleteCommentConfirmation = () => {
  const { comment } = useCommentCardContext()
  const { updateCommentsData } = useThreadContext()
  const { cancelAction } = useCommentActionContext()

  return (
    <div
      ref={(node) => node?.scrollIntoView?.({ block: 'end', behavior: 'smooth' })}
      style={{
        border: '2px dashed var(--angry-vibrant)',
        borderLeft: 'none',
        borderRight: 'none',
        paddingTop: '24px',
        paddingBottom: '24px',
        textAlign: 'center',
      }}
    >
      <h3 style={{ paddingBottom: '10px' }}>Are you sure?</h3>
      <Row>
        <BasicButton buttonProps={{ onClick: cancelAction }}>Cancel</BasicButton>
        <LoadingButton onClick={() => deleteComment(comment.id).then(cancelAction).then(updateCommentsData)}>
          Yes, delete my comment
        </LoadingButton>
      </Row>
    </div>
  )
}
