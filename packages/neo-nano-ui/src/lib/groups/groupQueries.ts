import { getGroupComments } from "../serverFunctions/groups/groupCommentOperations.test";
import { getGroupData, getGroupMembers, getGroupSummaries } from "../serverFunctions/groups/groupOperations";

export const getGroupSummariesQuery = () => ({
    queryFn: () => getGroupSummaries(),
    queryKey: ['group-summaries']
})

export const getGroupDataQuery = (id:string) => ({
    queryFn: () => getGroupData(id),
    queryKey: ['group', id,'data'],
})

export const getGroupMembersQuery = (id: string) => ({
    queryFn: () => getGroupMembers(id),
    queryKey: ['group', id, 'members']
})

export const getGroupCommentsQuery = (id: string) => ({
    queryFn: () => getGroupComments(id),
    queryKey: ['group', id, 'comments']
})

