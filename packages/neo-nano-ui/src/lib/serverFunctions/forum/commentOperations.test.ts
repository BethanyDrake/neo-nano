import { addCategory, addTopic, addUser } from '@/tests/utils/fillDb'
import { createThread } from './createThread'
import { getUserId } from '../_utils/getUserIdFromSession'
import { vi } from 'vitest'
import { clearDb } from '@/tests/utils/clearDb'
import { getThreadWithComments } from './getThreadWithComments'
import { addThreadComment, deleteComment, updateComment } from './commentOperations'
import { buildCreateThreadPayload } from './createThread.builders'
// @vitest-environment node
vi.mock('../_utils/getUserIdFromSession')

describe('commentOperations', () => {
  beforeEach(async () => {
    await clearDb()
    await addCategory()
    await addTopic()
  })

  describe('addThreadComment', () => {
    test('adding comment to thread returns the new total number of comments for the thread', async () => {
      const authorId = await addUser({ displayName: 'Author Name' })
      vi.mocked(getUserId).mockResolvedValue(authorId)
      const createdThread = await createThread(buildCreateThreadPayload())
      const { totalComments } = await addThreadComment(createdThread, '', '')
      expect(totalComments).toEqual(2)
    })
    test('error case: add comment to non-existant thread', async () => {
      const authorId = await addUser({ displayName: 'Author Name' })
      vi.mocked(getUserId).mockResolvedValue(authorId)
      await expect(addThreadComment('666', '', '')).rejects.toThrow(expect.objectContaining({ name: 'NeonDbError' }))
    })
  })

  describe('delete comment', () => {
    test('deleting a comment clears its text, marks it as deleted, and creates a snapshot', async () => {
      const authorId = await addUser({ displayName: 'Author Name' })
      vi.mocked(getUserId).mockResolvedValue(authorId)
      const createdThread = await createThread(buildCreateThreadPayload())
      const { createdComment } = await addThreadComment(createdThread, 'old comment text', '<p>old comment text</p>')
      await deleteComment(createdComment.id)
      const { commentCardDataEntries } = await getThreadWithComments(createdThread)
      expect(commentCardDataEntries[1].comment.text).toEqual('')
      expect(commentCardDataEntries[1].comment.removalStatus).toEqual('DELETED')
      expect(commentCardDataEntries[1].snapshots[0]).toEqual(
        expect.objectContaining({
          version: 0,
          richText: '<p>old comment text</p>',
          snapshotOf: parseInt(createdComment.id),
          text: 'old comment text',
        }),
      )
    })
    test("error case: cannot delete someone else's comment", async () => {
      const authorId = await addUser({ displayName: 'Author Name' })
      const otherAuthorId = await addUser({ displayName: 'Other Name' })
      vi.mocked(getUserId).mockResolvedValue(authorId)
      const createdThread = await createThread(buildCreateThreadPayload())
      const { createdComment } = await addThreadComment(createdThread, '', '')
      vi.mocked(getUserId).mockResolvedValue(otherAuthorId)
      await expect(deleteComment(createdComment.id)).rejects.toThrow(new Error('comment not found'))
    })
  })

  describe('update comment', () => {
    test('updating a comment modifies the text and creates a snapshot', async () => {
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

    test("error case: cannot update someone else's comment", async () => {
      const authorId = await addUser({ displayName: 'Author Name' })
      const otherAuthorId = await addUser({ displayName: 'Other Name' })
      vi.mocked(getUserId).mockResolvedValue(authorId)
      const createdThread = await createThread(buildCreateThreadPayload())
      const { createdComment } = await addThreadComment(createdThread, '', '')
      vi.mocked(getUserId).mockResolvedValue(otherAuthorId)
      await expect(updateComment(createdComment.id, '', '')).rejects.toThrow(new Error('comment not found'))
    })
  })
})
