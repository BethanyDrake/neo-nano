import {  getThreadReactions } from '../serverFunctions/forum/getThreadReactions'
export const fetchThreadReactions_queryKey = (threadId: string) => ['thread-reactions', threadId]
export const fetchThreadReactions = getThreadReactions
