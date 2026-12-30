import { addGroup, addUser } from '@/tests/utils/fillDb'
import { addGroupComment, getGroupComments } from './groupCommentOperations.test'
import { getUserId } from '../_utils/getUserIdFromSession'
import { createGroup } from './groupOperations'
vi.mock('../_utils/getUserIdFromSession')

describe('group comment operations', () => {
  describe('addGroupComment', () => {
    it('throws an error if user is not a member', async () => {
      const groupId = await addGroup()
      vi.mocked(getUserId).mockResolvedValue('1')
      await expect(() => addGroupComment(groupId, '')).rejects.toThrow()
    })

    it('add a comment to the group main thread', async () => {
      const owner = await addUser()

      vi.mocked(getUserId).mockResolvedValue(owner)
      const groupId = await createGroup({ title: '', description: '' })
      await addGroupComment(groupId, '')
      // initial thread comment plus the new comment
      expect(await getGroupComments(groupId)).toHaveLength(2)
    })
  })

  describe('getGroupComments', async () => {
    test('gets comment and author details', async () => {
      const owner = await addUser({ displayName: 'Some Name' })

      vi.mocked(getUserId).mockResolvedValue(owner)
      const groupId = await createGroup({ title: '', description: '' })
      await addGroupComment(groupId, 'Some text.')
      expect((await getGroupComments(groupId))[1]).toEqual({
        author: owner,
        id: expect.anything(),
        text: 'Some text.',
        displayName: 'Some Name',
      })
    })
  })
})
