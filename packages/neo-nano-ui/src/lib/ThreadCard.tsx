'use client'
import Link from 'next/link'
import { PropsWithChildren } from 'react'
import { ThreadSummary } from './serverFunctions/forum/getThreads'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { truncateText } from './misc'
import { useThreadHasNewComments } from '@/lib/forum/previouslySeenComments'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import styles from '@/lib/forum/forum.module.css'
import { NewBadge } from './forum/NewBadge'
import { Avatar } from './miscComponents/Avatar'
import { RelativeTime } from './miscComponents/RelativeTime'

export const ThreadList = ({ children }: PropsWithChildren) => <div className={styles.panel}>{children}</div>

export const ThreadCard = ({ thread, topicId }: { thread: ThreadSummary; topicId: string }) => {
  const { id, title, text, totalComments, removalStatus, startedBy, lastReplyBy, latest, topicTitle } = thread
  const hasNewComments = useThreadHasNewComments(id, totalComments, latest)
  // the first comment is the thread itself
  const replies = Math.max(0, totalComments - 1)

  if (removalStatus) {
    return (
      <div className={styles.removed}>
        <FontAwesomeIcon icon={faLock} />{' '}
        <span>
          {removalStatus === 'DELETED' && 'This thread has been deleted by the author'}
          {removalStatus === 'PENDING_REVIEW' && 'This thread is pending manual review.'}
          {removalStatus === 'REMOVED_INAPPROPRIATE' && 'This thread has been removed.'}
        </span>
        {removalStatus === 'DELETED' && (
          <Link style={{ paddingLeft: '10px' }} href={`/forum/${topicId}/${id}`}>
            (view history)
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className={styles.item}>
      <Avatar displayName={startedBy} />
      <div className={styles.itemBody}>
        <div>
          <Link
            href={`/forum/${topicId}/${id}`}
            className={[layoutElements.stretchedLink, styles.itemTitle].join(' ')}
          >
            {title}
          </Link>
          {hasNewComments && <NewBadge />}
        </div>
        <p>
          {thread.authorDisplayName}: {truncateText(text, 100)}
        </p>
        <div className={styles.meta}>
          {topicTitle && <span>{topicTitle}</span>}
          <span>Started by {startedBy}</span>
          <span>
            {lastReplyBy ? `Last reply by ${lastReplyBy} ` : 'Posted '}
            <RelativeTime date={latest} />
          </span>
          <span>{replies === 1 ? '1 reply' : `${replies} replies`}</span>
        </div>
      </div>
    </div>
  )
}
