import { getThreadSummaries } from '../serverFunctions/forum/getThreads'
import { getTopic } from '../serverFunctions/forum/getTopic'

export const getThreadSummariesQueryFunction = (topicId: string, page: number) => ({
    queryKey: ['topic-threads', topicId, 'page', page],
    queryFn: () =>  getThreadSummaries(topicId, page)
})

export const getTopicQueryFunction = (topicId: string) => ({
    queryKey: ['topic', topicId],
    queryFn: () =>  getTopic(topicId)
})

