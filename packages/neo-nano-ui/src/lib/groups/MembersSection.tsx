import { LeftRow } from '../layoutElements/flexLayouts'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { GroupMember } from '../serverFunctions/groups/groupOperations'
import classNames from './MembersSection.module.css'

export const MembersSection = ({ members }: { members: GroupMember[] }) => {
  console.log(members)
    return (
    <div className={classNames.MembersSection}>
      <h2>Members ({members.length})</h2>
      {members.map(({ displayName, id, isOwner }) => (<LeftRow key={id}>
        <AuthorLink displayName={displayName} id={id} />
        {isOwner && '(owner)'}
        </LeftRow>
      ))}
    </div>
  )
}
