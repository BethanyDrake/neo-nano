import { getGroupSummaries } from "../serverFunctions/groups/groupOperations";

export const getGroupSummariesQuery = () => ({
    queryFn: () => getGroupSummaries(),
    queryKey: ['group-summaries']
})