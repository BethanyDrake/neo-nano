import { clearDb } from '@/tests/utils/clearDb'
import { addCategory, addComment, addThread, addTopic, addUser, GENERAL_TOPIC } from '@/tests/utils/fillDb'

import { searchComments } from './searchComments'
import { flagComment } from '../../moderation/flagComment'
import { getUserId } from '../../_utils/getUserIdFromSession'
import { deleteComment } from '../commentOperations'
import { createGroup } from '../../groups/groupOperations'
import { GROUP_WELCOME_MESSAGE } from '../../groups/groupConstants'
vi.mock('../../_utils/getUserIdFromSession')

describe('searchComments', () => {
  beforeEach(async () => {
    await clearDb()
  })
  test('simple search', async () => {
    await addCategory()
    await addTopic()
    const threadId = await addThread({ topic: GENERAL_TOPIC })
    const matchingComment = await addComment(threadId, { text: 'Some plain text' })
    await addComment(threadId, { text: 'Some non-matching text' })
    const searchResult = await searchComments('plain')
    expect(searchResult).toHaveLength(1)
    expect(searchResult[0].id).toEqual(matchingComment)
  })
  it('excludes flagged and deleted comments', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    await addCategory()
    await addTopic()
    const threadId = await addThread({ topic: GENERAL_TOPIC })
    const spamComment = await addComment(threadId, { text: 'Some plain text' })
    const deletedComment = await addComment(threadId, { text: 'Other plain text', author: authorId })
    await deleteComment(deletedComment)
    await flagComment({ comment: spamComment, reason: 'spam', details: '' })
    const searchResult = await searchComments('plain')
    expect(searchResult).toHaveLength(0)
  })

  it('excludes comments on group threads', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    await createGroup({ title: '', description: '' })
    const searchResult = await searchComments(GROUP_WELCOME_MESSAGE)
    expect(searchResult).toHaveLength(0)
  })
})
