'use server'
import { Comment, RemovalSatus, Thread } from '@/lib/types/forum.types'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { THREADS_PER_PAGE } from '@/lib/misc'
import { getRemovalStatus } from '../moderation/getRemovalStatus'

export type ThreadSummary = Thread &
  Pick<Comment, 'text'> & {
    totalComments: number
    // author of the comment shown in `text`
    authorDisplayName: string
    startedBy: string
    // null when nobody has replied yet
    lastReplyBy: string | null
    // time of the last visible comment
    latest: Date
    topicTitle?: string
    removalStatus: RemovalSatus
  }

export const getThreadSummaries = async (topicId: string, currentPage: number) => {
  const sql = getQueryFunction()

  // Deleted and flagged comments don't count as activity, so they can't bump a thread.
  const _threads = await sql`
    SELECT threads.id, threads.title, threads.topic, threads.author,
      initial_comment.*, last_reply.last_reply_by, comment_data.count,
      COALESCE(last_reply.replied_at, initial_comment.posted_at) as latest
    FROM threads
      CROSS JOIN LATERAL (
        SELECT comments.id as initial_comment_id, comments.created_at as posted_at,
          comments.comment_text, comments.is_deleted, comments.review_status, users.display_name
        FROM comments JOIN users on comments.author=users.id
        WHERE comments.thread=threads.id
        ORDER BY comments.created_at ASC, comments.id ASC
        LIMIT 1) as initial_comment
      CROSS JOIN LATERAL (
        SELECT COUNT(comments.id) as count FROM comments
        WHERE comments.thread=threads.id) as comment_data
      LEFT JOIN LATERAL (
        SELECT users.display_name as last_reply_by, comments.created_at as replied_at
        FROM comments JOIN users on comments.author=users.id
        WHERE comments.thread=threads.id
        AND comments.id != initial_comment.initial_comment_id
        AND NOT comments.is_deleted
        AND comments.review_status IS NULL
        ORDER BY comments.created_at DESC, comments.id DESC
        LIMIT 1) as last_reply ON true
    WHERE threads.topic=${topicId}
    ORDER BY latest DESC, threads.id DESC
    LIMIT ${THREADS_PER_PAGE}
    OFFSET ${(currentPage - 1) * THREADS_PER_PAGE}
    `

  return _threads.map((_thread) => ({
    id: _thread.id,
    title: _thread.title,
    topic: _thread.topic,
    author: _thread.author,
    latest: _thread.latest,
    authorDisplayName: _thread.display_name,
    startedBy: _thread.display_name,
    lastReplyBy: _thread.last_reply_by,
    text: _thread.comment_text,
    totalComments: parseInt(_thread.count),
    removalStatus: getRemovalStatus(_thread.review_status, _thread.is_deleted),
  })) as ThreadSummary[]
}
