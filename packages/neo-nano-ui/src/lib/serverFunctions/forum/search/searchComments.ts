'use server'

import { getQueryFunction } from '../../_utils/getQueryFunction'
import { RawComment } from '../rowMappers'

export type SearchResult = {
  id: string
  text: string
  richText: string
  threadTitle: string
}

export const searchComments = async (query: string): Promise<SearchResult[]> => {
  console.log('getForumTopics')
  const sql = getQueryFunction()

  const comments = (await sql`
SELECT comments.*, threads.title, threads.id as threadId
FROM comments JOIN threads on comments.thread = threads.id
JOIN topics ON threads.topic = topics.id
WHERE to_tsvector('english', comments.comment_text) @@ websearch_to_tsquery('english', ${query}) 
AND topics.category!='groups'
AND comments.review_status IS NULL
AND comments.is_deleted=false
ORDER BY comments.created_at DESC
LIMIT 50
   `) as (RawComment & { title: string })[]

  return comments.map(({ comment_text, id, rich_text, title }) => ({
    id,
    richText: rich_text,
    text: comment_text,
    threadTitle: title,
  }))
}
