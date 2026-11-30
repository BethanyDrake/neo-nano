
import { getCommentLocation } from '@/lib/serverFunctions/forum/search/getCommentLocation'
import { redirect } from 'next/navigation'

export default async function Page({ params }: { params: Promise<{ 'comment-id': string }> }) {
  const {threadId, topicId, page} = await getCommentLocation((await params)['comment-id'])
  return redirect(`/forum/${topicId}/${threadId}?page=${page}`)
}
