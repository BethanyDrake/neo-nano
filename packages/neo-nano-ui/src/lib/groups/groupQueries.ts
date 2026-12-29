import { getGroupData, getGroupMembers, getGroupSummaries, getMyGroups } from "../serverFunctions/groups/groupOperations";

export const getGroupSummariesQuery = () => ({
    queryFn: () => getGroupSummaries(),
    queryKey: ['group-summaries']
})

export const getGroupDataQuery = (id:string) => ({
    queryFn: () => getGroupData(id),
    queryKey: ['group', 'data', id],
})

export const getGroupMembersQuery = (id: string) => ({
    queryFn: () => getGroupMembers(id),
    queryKey: ['group', 'members', id]
})

export const getMyGroupsQuery = () => ({
    queryFn: () => getMyGroups(),
    queryKey: ['my-groups']
})