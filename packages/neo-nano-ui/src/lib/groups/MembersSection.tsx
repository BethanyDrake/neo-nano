import { LeftRow } from '../layoutElements/flexLayouts'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { GroupMember } from '../serverFunctions/groups/groupOperations'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'

export const MembersSection = ({ members }: { members: GroupMember[] }) => {
  console.log(members)
    return (
    <div className={layoutElements.Card}>
      <h2>Members ({members.length})</h2>
      {members.map(({ displayName, id, isOwner }) => (<LeftRow key={id}>
        <AuthorLink displayName={displayName} id={id} />
        {isOwner && '(owner)'}
        </LeftRow>
      ))}
    </div>
  )
}
