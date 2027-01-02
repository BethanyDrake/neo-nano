import { addCategory, addTopic, addUser, GENERAL_TOPIC } from '@/tests/utils/fillDb'
import { createThread } from './createThread'
import { getUserId } from '../_utils/getUserIdFromSession'
import { vi } from 'vitest'
import { clearDb } from '@/tests/utils/clearDb'
import { getThreadSummaries } from './getThreads'
import { buildCreateThreadPayload } from './createThread.builders'
import { getThreadWithComments } from './getThreadWithComments'
import { deleteComment } from './commentOperations'
// @vitest-environment node
vi.mock('../_utils/getUserIdFromSession')

describe('createThread', () => {
  beforeEach(async () => {
    await clearDb()
    await addCategory()
    await addTopic()
  })

  test('create a thread and an initial comment', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    await createThread({
      title: 'Thread Title',
      topic: GENERAL_TOPIC,
      commentText: 'Some comment text.',
      commentRichText: '<p>Some comment text.</p>',
    })

    expect((await getThreadSummaries(GENERAL_TOPIC, 1))[0]).toEqual({
      author: authorId,
      authorDisplayName: 'Author Name',
      startedBy: 'Author Name',
      lastReplyBy: null,
      id: expect.anything(),
      latest: expect.anything(),
      text: 'Some comment text.',
      title: 'Thread Title',
      topic: GENERAL_TOPIC,
      totalComments: 1,
      removalStatus: null,
    })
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
})
