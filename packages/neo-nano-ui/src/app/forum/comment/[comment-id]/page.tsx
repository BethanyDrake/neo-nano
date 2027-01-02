
import { getCommentLocation } from '@/lib/serverFunctions/forum/search/getCommentLocation'
import { redirect } from 'next/navigation'

export default async function Page({ params }: { params: Promise<{ 'comment-id': string }> }) {
  const commentId = (await params)['comment-id']
  const {threadId, topicId, page} = await getCommentLocation(commentId)
  return redirect(`/forum/${topicId}/${threadId}?page=${page}&comment=${commentId}`)
}
