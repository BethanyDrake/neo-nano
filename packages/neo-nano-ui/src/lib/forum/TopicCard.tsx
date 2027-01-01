'use client'
import { useTopicHasNewActivity } from './previouslySeenComments'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import Link from 'next/link'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import { plural1 } from '../misc'
import { NewBadge } from './NewBadge'
import styles from './forum.module.css'

export const TopicCard = ({
  topicId,
  title,
  icon,
  description,
  totalComments,
  totalThreads,
  latestActivity,
}: {
  topicId: string
  title: string
  icon: IconProp
  description: string
  totalThreads: number
  totalComments: number
  latestActivity: string | null
}) => {
  const hasNewActivity = useTopicHasNewActivity(topicId, totalThreads, totalComments, latestActivity)

  return (
    <div className={styles.item}>
      <div className={styles.topicIcon}>
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className={styles.itemBody}>
        <div>
          <Link href={`/forum/${topicId}`} className={[styles.itemTitle, layoutElements.stretchedLink].join(' ')}>
            {title}
          </Link>
          {hasNewActivity && <NewBadge />}
        </div>
        <div>{description}</div>
        <div className={styles.meta}>
          <span>{plural1(totalThreads, 'thread')}</span>
          <span>{plural1(totalComments, 'comment')}</span>
        </div>
      </div>
    </div>
  )
}
