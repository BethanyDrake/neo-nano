import { LeftRow } from '../layoutElements/flexLayouts'
import { AuthorLink } from '../miscComponents/AuthorLink'
import { GroupComment } from '../serverFunctions/groups/groupCommentOperations.test'

import layoutElements from '@/lib/layoutElements/layoutElements.module.css'

export const CommentsSection = ({ comments }: { comments: GroupComment[] }) => {
  return (
    <div className={layoutElements.Card}>
      <h2>Chat</h2>
      {comments.map(({ text, id, displayName, author }) => (
        <LeftRow key={id}>
          <AuthorLink displayName={displayName} id={author} suffix=":" />
          {text}
        </LeftRow>
      ))}
    </div>
  )
}
