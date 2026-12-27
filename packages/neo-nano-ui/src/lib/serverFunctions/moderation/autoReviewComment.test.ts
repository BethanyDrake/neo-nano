import { clearDb } from '@/tests/utils/clearDb'
import { addCategory, addTopic, addUser } from '@/tests/utils/fillDb'
import { buildCreateThreadPayload } from '../forum/createThread.builders'
import { createThread } from '../forum/createThread'
import { addThreadComment } from '../forum/commentOperations'
import { classifyComment } from './isSpam'
import { getFlaggedComments } from './getFlaggedComments'
import { autoReviewComment } from './autoReviewComment'
import { getUserId } from '../_utils/getUserIdFromSession'
vi.mock('./isSpam')
vi.mock('../_utils/getUserIdFromSession')

describe('autoReviewComment', () => {
  let commentId: string
  beforeEach(async () => {
    vi.mocked(classifyComment).mockResolvedValue({ isInappropriate: false, confidence: 0, category: 'spam' })
    await clearDb()
    await addCategory()
    await addTopic()
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    const createdThread = await createThread(buildCreateThreadPayload())
    const { createdComment } = await addThreadComment(createdThread, '', '')
    commentId = createdComment.id
  })
  it('flags innapropriate comments', async () => {
    vi.mocked(classifyComment).mockResolvedValue({ isInappropriate: true, confidence: 0.95, category: 'spam' })
    expect(await autoReviewComment(commentId, '')).toEqual(true)
    const flaggedComments = await getFlaggedComments()
    expect(flaggedComments.length).toEqual(1)
    expect(flaggedComments[0].comment.id).toEqual(commentId)
    expect(flaggedComments[0].flag).toEqual(
      expect.objectContaining({
        details: 'Flagged by AI. Confidence: 0.95',
        reason: 'spam',
        reviewOutcome: null,
        reviewedBy: null,
      }),
    )
  })

  it('does not flag low confidence assessments', async () => {
    vi.mocked(classifyComment).mockResolvedValue({ isInappropriate: true, confidence: 0.5, category: 'spam' })
    expect(await autoReviewComment(commentId, '')).toEqual(false)
    const flaggedComments = await getFlaggedComments()
    expect(flaggedComments.length).toEqual(0)
  })

   it('does not appropriate comments', async () => {
    vi.mocked(classifyComment).mockResolvedValue({ isInappropriate: false, confidence: 0.95, category: 'spam' })
    expect(await autoReviewComment(commentId, '')).toEqual(false)
    const flaggedComments = await getFlaggedComments()
    expect(flaggedComments.length).toEqual(0)
  })
})
