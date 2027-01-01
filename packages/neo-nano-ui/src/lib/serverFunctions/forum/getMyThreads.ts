import { THREADS_PER_PAGE } from '@/lib/misc'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { ThreadSummary } from './getThreads'
import { getExternalId } from '../_utils/getUserIdFromSession'
import { getRemovalStatus } from '../moderation/getRemovalStatus'

export const getMyThreads = async () => {
  const sql = getQueryFunction()
  const myExternalId = await getExternalId()
  const _threads = await sql`
SELECT threads.id, threads.title, threads.author, threads.topic, topics.title as topic_title, users.display_name as started_by,
  comment_details.*, comment_data.*, initial_comment_status.*
FROM threads JOIN users ON threads.author=users.id
 JOIN topics ON threads.topic=topics.id, 
 LATERAL (
    SELECT comments.id as latest_comment_id, comments.created_at as latest, comments.comment_text, users.display_name
    FROM comments join users on comments.author=users.id
    WHERE comments.thread=threads.id
    AND NOT comments.is_deleted
    AND comments.review_status IS NULL
    ORDER BY comments.created_at desc, comments.id desc LIMIT 1) as comment_details,
  LATERAL (
    SELECT comments.id as initial_comment_id, comments.review_status, comments.is_deleted
    FROM comments join users on comments.author=users.id
    WHERE comments.thread=threads.id order by comments.created_at asc, comments.id asc LIMIT 1) as initial_comment_status,
  LATERAL (
    SELECT COUNT(comments.id)
    FROM comments
    WHERE comments.thread = threads.id
    GROUP BY threads.id) as comment_data
WHERE users.external_id=${myExternalId}
ORDER BY latest DESC
LIMIT ${THREADS_PER_PAGE}
    `

  const threadSummaries = _threads.map((_thread) => ({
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
    removalStatus: getRemovalStatus(_thread.review_status, _thread.is_deleted),
  })) as ThreadSummary[]

  return threadSummaries
}
