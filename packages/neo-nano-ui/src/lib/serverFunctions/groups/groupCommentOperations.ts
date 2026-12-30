'use server'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { getUserId } from '../_utils/getUserIdFromSession'
import { getSingle } from '../_utils/getSingle'
import { addThreadComment } from '../forum/commentOperations'
import { RawComment } from '../forum/rowMappers'
import { Comment, Profile } from '@/lib/types/forum.types'

// throws if not a member
const assertIsGroupMember = async (groupId: string) => {
  const user_id = await getUserId()
  const rows = await getQueryFunction()`
      SELECT bool_or(group_memberships.user_id=${user_id}) as is_my_group 
      FROM group_memberships
      WHERE group_id=${groupId}
      `

  if (rows.length === 0 || !rows[0].is_my_group) {
    throw new Error('Not a member.')
  }
}

export const addGroupComment = async (id: string, commentText: string) => {
  console.log('addGroupComment')
  await assertIsGroupMember(id)

  const groupThreadRow = await getSingle(
    'main thread for group',
    getQueryFunction()`
      SELECT threads.id
      FROM threads
      JOIN groups ON threads.topic=groups.topic
      WHERE groups.id=${id}
      `,
  )

  const groupMainThreadId = groupThreadRow.id
  await addThreadComment(groupMainThreadId, commentText, '')
}

export type GroupComment = Pick<Comment, 'id' | 'author' | 'text'> & Pick<Profile, 'displayName'>

export const getGroupComments = async (id: string, page: number = 0, commentsPerPage: number =10): Promise<GroupComment[]> => {
  console.log("getting comments", {page, commentsPerPage})
  const rows = (await getQueryFunction()`
      SELECT comments.*, users.display_name
      FROM comments JOIN threads ON comments.thread=threads.id
      JOIN groups ON threads.topic=groups.topic
      JOIN users ON users.id=comments.author
      WHERE groups.id=${id}
      ORDER BY comments.created_at DESC
      LIMIT ${commentsPerPage}
      OFFSET ${page * commentsPerPage}
      `) as (RawComment & { display_name: string })[]
  return rows.map((rawComment) => ({
    id: rawComment.id,
    text: rawComment.comment_text,
    author: rawComment.author,
    displayName: rawComment.display_name,
  }))
}
