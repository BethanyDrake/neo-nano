import { clearDb } from '@/tests/utils/clearDb'
import { addCategory, addComment, addThread, addTopic, GENERAL_TOPIC } from '@/tests/utils/fillDb'

import { searchComments } from './searchComments'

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
})
