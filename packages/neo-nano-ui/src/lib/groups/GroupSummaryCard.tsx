import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Column, LeftRow, } from '../layoutElements/flexLayouts'
import { GroupSummary } from '../serverFunctions/groups/groupOperations'
import { faPeopleGroup } from '@fortawesome/free-solid-svg-icons'
import styles from '@/lib/styles/forum.module.css'
import Link from 'next/link'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'

export const GroupSummaryCard = ({ title, description, id, memberCount }: GroupSummary) => {
  return (
    <div className={styles['forum-item']}>
      <Column>
        <LeftRow>
          <Link href={`groups/${id}`} className={[styles['forum-item-title'], layoutElements.stretchedLink].join(' ')}>
              {title}
            </Link>
          <span>
            <FontAwesomeIcon icon={faPeopleGroup} />
            {memberCount}
          </span>
        </LeftRow>
        <div className={styles['forum-sub-title']}>{description}</div>
      </Column>
    </div>
  )
}
