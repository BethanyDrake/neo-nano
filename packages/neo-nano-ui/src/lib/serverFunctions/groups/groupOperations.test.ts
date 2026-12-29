import { addUser } from '@/tests/utils/fillDb'
import { getUserId, isLoggedIn } from '../_utils/getUserIdFromSession'
import {
  createGroup,
  getGroupData,
  getGroupMembers,
  getGroupSummaries,
  getMyGroups,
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
      }),
    ])
  })

  test('create a group, then get it', async () => {
    const owner = await addUser()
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
      }),
    )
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

  describe('getMyGroups', () => {
    test('empty if not logged in', async () => {
      vi.mocked(isLoggedIn).mockResolvedValue(false)
      expect(await getMyGroups()).toEqual([])
    })

    test('returns a list of my groups', async () => {
      vi.mocked(isLoggedIn).mockResolvedValue(true)
      expect(await getMyGroups()).toEqual([])
      const owner = await addUser({ displayName: 'Alice' })
      vi.mocked(getUserId).mockResolvedValue(owner)
      const group1 = await createGroup({ title: 'Some title', description: 'Some description' })
      const group2 = await createGroup({ title: 'Some title', description: 'Some description' })
      expect(await getMyGroups()).toEqual([group1, group2])
    })
  })
})
