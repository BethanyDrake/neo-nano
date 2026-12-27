import { addCategory, addTopic, addUser, GENERAL_TOPIC } from '@/tests/utils/fillDb'
import { createThread } from './createThread'
import { getUserId } from '../_utils/getUserIdFromSession'
import { vi } from 'vitest'
import { clearDb } from '@/tests/utils/clearDb'
import { getThreadWithComments } from './getThreadWithComments'
import { addThreadComment, deleteComment, updateComment } from './addThreadComment'
import { getThreadSummaries } from './getThreads'
// @vitest-environment node
vi.mock('../_utils/getUserIdFromSession')

const buildCreateThreadPayload = () => ({
  title: 'Thread Title',
  topic: GENERAL_TOPIC,
  commentText: 'Some comment text.',
  commentRichText: '<p>Some comment text.</p>',
})

describe('createThread', () => {
  beforeEach(async () => {
    await clearDb()
    await addCategory()
    await addTopic()
  })
  test('create thread then delete the initial comment ', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const threadSummaries = await getThreadSummaries(GENERAL_TOPIC, 1)
    expect(threadSummaries[0].removalStatus).toEqual(null)
    const initialCommentId = (await getThreadWithComments(createdThread)).commentCardDataEntries[0].comment.id
    console.log({ initialCommentId })
    await deleteComment(initialCommentId)
    const updatedThreadSummaries = await getThreadSummaries(GENERAL_TOPIC, 1)
    expect(updatedThreadSummaries[0].removalStatus).toEqual('DELETED')
  })

  test('adding comment to thread returns the new total number of comments for the thread', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const { totalComments } = await addThreadComment(createdThread, '', '')
    expect(totalComments).toEqual(2)
  })

  test("cannot delete someone else's comment", async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    const otherAuthorId = await addUser({ displayName: 'Other Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const { createdComment } = await addThreadComment(createdThread, '', '')
    vi.mocked(getUserId).mockResolvedValue(otherAuthorId)
    expect(deleteComment(createdComment.id)).rejects.toThrow(new Error('comment not found'))
  })

  test('updating a comment creates a snapshot', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const { createdComment } = await addThreadComment(createdThread, 'old comment text', '<p>old comment text</p>')
    await updateComment(createdComment.id, 'new comment text', '<p>new comment text</p>')

    const { commentCardDataEntries } = await getThreadWithComments(createdThread)
    expect(commentCardDataEntries[1].comment.text).toEqual('new comment text')
    expect(commentCardDataEntries[1].snapshots[0]).toEqual(
      expect.objectContaining({
        version: 0,
        richText: '<p>old comment text</p>',
        snapshotOf: parseInt(createdComment.id),
        text: 'old comment text',
      }),
    )
  })

  test("cannot update someone else's comment", async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    const otherAuthorId = await addUser({ displayName: 'Other Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const { createdComment } = await addThreadComment(createdThread, '', '')
    vi.mocked(getUserId).mockResolvedValue(otherAuthorId)
    expect(updateComment(createdComment.id, '', '')).rejects.toThrow(new Error('comment not found'))
  })
})
