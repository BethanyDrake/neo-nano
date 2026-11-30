import { addCategory, addComment, addThread, addTopic, addUser, GENERAL_TOPIC } from "@/tests/utils/fillDb"
import { getUserId } from "../../_utils/getUserIdFromSession"
import { getCommentLocation } from "./getCommentLocation"
import { clearDb } from "@/tests/utils/clearDb"

vi.mock('../../_utils/getUserIdFromSession')
describe('getCommentLocation', () => {
     beforeEach(async () => {
        await clearDb()
      })
    test('the first comment of a thread is on page 1', async () => {
    const authorId = await addUser({ displayName: 'Author Name' })
    vi.mocked(getUserId).mockResolvedValue(authorId)
    await addCategory()
    await addTopic()
    const threadId = await addThread({topic: GENERAL_TOPIC})
    const commentId = await addComment(threadId)
    const location = await getCommentLocation(commentId)
    expect(location.page).toEqual(1)
  })
})