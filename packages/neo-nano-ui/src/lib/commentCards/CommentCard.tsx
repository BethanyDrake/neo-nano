'use client'
import dynamic from 'next/dynamic'
import { ClientSideOnly } from '../ClientSideOnly'
import { Comment, CommentSnapshot, Profile, RemovalSatus } from '@/lib/types/forum.types'
import { Column } from '../layoutElements/flexLayouts'
import { ReportCommentWrapper } from '../modals/ReportCommentModal'
import classNames from './CommentCard.module.css'
import { LikeButton } from './LikeButton'
import { ReplyToCommentForm } from '../expandableForms/AddCommentForm'
import { createContext, PropsWithChildren, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useIsLoggedIn } from '../hooks/useIsLoggedIn'
import { MoreActions } from './MoreActions'
import { EditCommentForm } from '../expandableForms/EditCommentForm'
import { CommentSnapshotView } from './CommentSnapshotView'
import { DeleteCommentConfirmation } from './DeleteCommentConfirmation'
import { useThreadContext } from '../context/ThreadContext'
import { buildComment } from '../types/forum.builders'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { Avatar } from '../miscComponents/Avatar'
import { RelativeTime } from '../miscComponents/RelativeTime'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faReply } from '@fortawesome/free-solid-svg-icons'

const RichTextDisplay = dynamic(() => import('../richText/RichTextDisplay'), {
  ssr: false,
})

export type CommentCardDataEntry = {
  comment: Pick<Comment, 'id' | 'text' | 'richText' | 'createdAt'> & {removalStatus: RemovalSatus}
  author: Pick<Profile, 'id' | 'displayName'>
  snapshots: CommentSnapshot[]
}

export const buildCommentDataEntry = (overrides = {}): CommentCardDataEntry['comment'] => {
  return {
    ...buildComment(),
    removalStatus: null,
    ...overrides
  }
}

export const CommentCardContext = createContext<CommentCardDataEntry>({
  comment: {
    richText: '',
    id: '',
    text: '',
    createdAt: new Date(),
    removalStatus: null
  },
  author: {
    id: '',
    displayName: '',
  },
  snapshots: [],
})

export const useCommentCardContext = () => useContext(CommentCardContext)

export type CommentAction = 'reply' | 'report' | 'edit' | 'delete'
type CommentActionContextType = {
  activeAction?: CommentAction
  setActiveAction: (action?: CommentAction) => void
  cancelAction: () => void
}

export const CommentActionContext = createContext<CommentActionContextType>({
  setActiveAction: () => {},
  cancelAction: () => {},
})

export const useCommentActionContext = () => useContext(CommentActionContext)

export const WithAction = ({ action, children }: { action: CommentAction } & PropsWithChildren) => {
  const { activeAction } = useCommentActionContext()
  return activeAction === action ? children : null
}

export const CommentCard = ({
  comment,
  author,
  snapshots,
  isThreadStarter = false,
  isHighlighted = false,
}: CommentCardDataEntry & { isThreadStarter?: boolean; isHighlighted?: boolean }) => {
  const hasUnreviewedFlag = comment.removalStatus === 'PENDING_REVIEW'
  const hasConfirmedFlag =comment.removalStatus === 'REMOVED_INAPPROPRIATE'
  const isLoggedIn = useIsLoggedIn()
  const { isLocked } = useThreadContext()
  const canReact = !isLocked && !comment.removalStatus

  const commentCardContext = useMemo(() => ({ comment, author, snapshots }), [comment, author, snapshots])
  const [minHeight, setMinHeight] = useState<number>()
  const cardContainerRef = useRef<HTMLDivElement>(null)
  const [activeAction, setActiveAction] = useState<CommentAction>()
  const actionContext = useMemo(() => {
    return {
      activeAction,
      setActiveAction,
      cancelAction: () => setActiveAction(undefined),
    }
  }, [activeAction])

  useLayoutEffect(() => {
    if (cardContainerRef.current) {
      setMinHeight(cardContainerRef.current.offsetHeight)
    }
  }, [])

  if (hasConfirmedFlag) {
    return (
      <div className={classNames.card}>
        <p className={classNames.confirmedInappropriateMessage}>This comment has been removed.</p>
      </div>
    )
  }

  if (hasUnreviewedFlag) {
    return (
      <div className={classNames.card}>
        <p className={classNames.flaggedCommentMessage}>
          This comment has been flagged as potentially inappropriate, and has been hidden while pending manual review.
        </p>
      </div>
    )
  }

  return (
    <CommentCardContext.Provider value={commentCardContext}>
      <CommentActionContext.Provider value={actionContext}>
        <div style={{ minHeight: minHeight }} ref={cardContainerRef} className={[classNames.card, isHighlighted ? classNames.highlighted : ''].join(' ')}>
          <Column>
            <div className={classNames.header}>
              <Avatar displayName={author.displayName} />
              <AuthorLink {...author} />
              {isThreadStarter && <span className={classNames.threadStarter}>Thread starter</span>}
              <RelativeTime className={classNames.datetime} date={comment.createdAt} />
            </div>
            {comment.removalStatus === 'DELETED' && (
              <p className={classNames.deletedMessage}>This comment has been deleted by the author.</p>
            )}
            <ClientSideOnly fallback={<p>{comment.text}</p>}>
              <RichTextDisplay richText={comment.richText} />
            </ClientSideOnly>
            {snapshots.length > 0 && (
              <div style={{ textAlign: 'right' }}>
                {snapshots.map((snapshot) => (
                  <CommentSnapshotView key={`${comment.id}-${snapshot.version}`} snapshot={snapshot} />
                ))}
              </div>
            )}
            <div className={classNames.actions}>
              {canReact && <LikeButton commentId={comment.id} />}
              {canReact && isLoggedIn && (
                <button className={classNames.replyButton} onClick={() => setActiveAction('reply')}>
                  <FontAwesomeIcon icon={faReply} /> Reply
                </button>
              )}
              <span className={classNames.moreActions}>{isLoggedIn && <MoreActions />}</span>
            </div>
          </Column>
        </div>
        <WithAction action="reply">
          <div className={classNames.replyForm}>
            <ReplyToCommentForm />
          </div>
        </WithAction>
        <WithAction action="report">
          <ReportCommentWrapper />
        </WithAction>
        <WithAction action="edit">
          <EditCommentForm />
        </WithAction>
        <WithAction action="delete">
          <DeleteCommentConfirmation />
        </WithAction>
      </CommentActionContext.Provider>
    </CommentCardContext.Provider>
  )
}
