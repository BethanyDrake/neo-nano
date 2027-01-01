import { THREADS_PER_PAGE } from '@/lib/misc'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { ThreadSummary } from './getThreads'

export const getRecentlyUpdatedThreads = async (limit: number = THREADS_PER_PAGE) => {
  console.log('getRecentlyUpdatedThreads')
  const sql = getQueryFunction()

  // Skips group chats, which aren't part of the public forum,
  // and threads that are locked because their first comment was removed.
  const _threads = await sql`
    SELECT threads.id, threads.title, threads.topic, threads.author,
      topics.title as topic_title, starter.display_name as started_by,
      latest_comment.*, initial_comment.initial_comment_id, comment_data.count
    FROM threads
      JOIN topics ON threads.topic=topics.id
      LEFT JOIN users as starter ON threads.author=starter.id
      CROSS JOIN LATERAL (
        SELECT comments.id as latest_comment_id, comments.created_at as latest,
          comments.comment_text, users.display_name
        FROM comments JOIN users on comments.author=users.id
        WHERE comments.thread=threads.id
        AND NOT comments.is_deleted
        AND comments.review_status IS NULL
        ORDER BY comments.created_at DESC, comments.id DESC
        LIMIT 1) as latest_comment
      CROSS JOIN LATERAL (
        SELECT comments.id as initial_comment_id, comments.is_deleted, comments.review_status
        FROM comments
        WHERE comments.thread=threads.id
        ORDER BY comments.created_at ASC, comments.id ASC
        LIMIT 1) as initial_comment
      CROSS JOIN LATERAL (
        SELECT COUNT(comments.id) as count FROM comments
        WHERE comments.thread=threads.id) as comment_data
    WHERE topics.category IS DISTINCT FROM 'groups'
    AND NOT initial_comment.is_deleted
    AND initial_comment.review_status IS NULL
    ORDER BY latest DESC, threads.id DESC
    LIMIT ${limit}
    `

  return _threads.map((_thread) => ({
    id: _thread.id,
    title: _thread.title,
    topic: _thread.topic,
    author: _thread.author,
    topicTitle: _thread.topic_title,
    latest: _thread.latest,
    authorDisplayName: _thread.display_name,
    startedBy: _thread.started_by,
    lastReplyBy: _thread.latest_comment_id === _thread.initial_comment_id ? null : _thread.display_name,
    text: _thread.comment_text,
    totalComments: parseInt(_thread.count),
    removalStatus: null,
  })) as ThreadSummary[]
}
