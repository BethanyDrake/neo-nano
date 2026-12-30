import { addUser } from '@/tests/utils/fillDb'
import { getUserId, isLoggedIn } from '../_utils/getUserIdFromSession'
import {
  createGroup,
  getGroupData,
  getGroupMembers,
  getGroupSummaries,
  joinGroup,
} from './groupOperations'
import { clearDb } from '@/tests/utils/clearDb'

vi.mock('../_utils/getUserIdFromSession')

describe('group operations', () => {
  beforeEach(async () => {
    await clearDb()
  })
  test('create a group, then view it in the group list', async () => {
    const owner = await addUser()
    vi.mocked(isLoggedIn).mockResolvedValue(true)
    vi.mocked(getUserId).mockResolvedValue(owner)
    const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
    const summaries = await getGroupSummaries()
    expect(summaries).toEqual([
      expect.objectContaining({
        id: groupId,
        title: 'Some title',
        description: 'Some description',
        topic: `group-${groupId}`,
        memberCount: 1,
        isMyGroup: true
      }),
    ])
  })

  test('create a group, then get it', async () => {
    const owner = await addUser()
    vi.mocked(isLoggedIn).mockResolvedValue(true)
    vi.mocked(getUserId).mockResolvedValue(owner)
    const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
    const groupData = await getGroupData(groupId)
    expect(groupData).toEqual(
      expect.objectContaining({
        id: groupId,
        title: 'Some title',
        description: 'Some description',
        topic: `group-${groupId}`,
        memberCount: 1,
        isMyGroup: true
      }),
    )
  })

  describe('getGroupData', () => {
    test('isMyGroup is false if logged out', async () => {
      const owner = await addUser()
      vi.mocked(isLoggedIn).mockResolvedValue(true)
      vi.mocked(getUserId).mockResolvedValue(owner)
      const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
      
      //reset mocks
      vi.mocked(getUserId).mockReset()
      vi.mocked(isLoggedIn).mockResolvedValue(false)
      
      const groupData = await getGroupData(groupId)
      expect(groupData.isMyGroup).toBe(false)
      
      // important that we don't redirect the user if not logged in
      expect(getUserId).not.toHaveBeenCalled()
    })

    test('isMyGroup is false if logged in as a member out', async () => {
      const owner = await addUser()
      vi.mocked(isLoggedIn).mockResolvedValue(true)
      vi.mocked(getUserId).mockResolvedValue(owner)
      const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
      const groupData = await getGroupData(groupId)
      expect(groupData.isMyGroup).toBe(true)
    })
  })

  test('getGroupMembers', async () => {
    const owner = await addUser({ displayName: 'Alice' })
    vi.mocked(getUserId).mockResolvedValue(owner)
    const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
    const groupMembers = await getGroupMembers(groupId)
    expect(groupMembers).toEqual([
      {
        displayName: 'Alice',
        id: owner,
        isOwner: true,
      },
    ])
  })

  test('joinGroup', async () => {
    const owner = await addUser({ displayName: 'Alice' })
    const member = await addUser({ displayName: 'Alice' })
    vi.mocked(getUserId).mockResolvedValue(owner)
    const groupId = await createGroup({ title: 'Some title', description: 'Some description' })
    vi.mocked(getUserId).mockResolvedValue(member)
    await joinGroup(groupId)

    const groupMembers = await getGroupMembers(groupId)
    expect(groupMembers).toHaveLength(2)
  })
})
