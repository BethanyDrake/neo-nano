import { getGroupComments, GroupComment } from '../serverFunctions/groups/groupCommentOperations'
import { getGroupData, getGroupMembers, getGroupSummaries } from '../serverFunctions/groups/groupOperations'

export const getGroupSummariesQuery = () => ({
  queryFn: () => getGroupSummaries(),
  queryKey: ['group-summaries'],
})

export const getGroupDataQuery = (id: string) => ({
  queryFn: () => getGroupData(id),
  queryKey: ['group', id, 'data'],
})

export const getGroupMembersQuery = (id: string) => ({
  queryFn: () => getGroupMembers(id),
  queryKey: ['group', id, 'members'],
})

export const GROUP_COMMENTS_PER_PAGE = 10

export const getGroupCommentsInfinteQuery = (groupId: string) => ({
  initialPageParam: 0,
  getNextPageParam: (lastPage: GroupComment[], pages: GroupComment[][]) => {
    if (lastPage.length < GROUP_COMMENTS_PER_PAGE) {
      return undefined
    }
    return pages.length
  },

  queryFn: ({ pageParam }: { pageParam: number }) => {
    return getGroupComments(groupId, pageParam, GROUP_COMMENTS_PER_PAGE)
  },
  queryKey: ['group', groupId, 'comments'],
})
