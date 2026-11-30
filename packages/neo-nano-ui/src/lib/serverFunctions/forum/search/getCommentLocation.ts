'use server'
import { COMMENTS_PER_PAGE } from '@/lib/misc'
import { getQueryFunction } from '../../_utils/getQueryFunction'
import { getSingle } from '../../_utils/getSingle'

export const getCommentLocation = async (commentId: string) => {
  const sql = getQueryFunction()
  const { thread_id, topic_id } = await getSingle(
    'Comment',
    sql`SELECT 
       threads.id as thread_id,
       threads.topic as topic_id
       FROM comments 
       JOIN threads ON comments.thread=threads.id
       WHERE comments.id=${commentId}
       `,
  )

  const { row_number } = await getSingle(
    'row number',
    getQueryFunction()`SELECT row_number FROM (
    SELECT ROW_NUMBER() over(order by comments.created_at) AS row_number, comments.thread, comments.id AS comment_id 
    FROM comments WHERE thread=${thread_id}
    ) WHERE comment_id=${commentId}`,
  )

  const page = Math.ceil(row_number / COMMENTS_PER_PAGE)

  return { threadId: thread_id, topicId: topic_id, page }
}
