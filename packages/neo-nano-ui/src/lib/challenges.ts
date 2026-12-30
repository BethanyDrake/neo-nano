import { hoursToMinutes, isFuture, isPast, parseISO } from 'date-fns'
import { getChallengeEndDate } from './serverFunctions/goals/goalUtils'
import { Goal } from './types/forum.types'

export type ChallengeType = '80hEdit' | 'NovelNovember' | 'MidYearNovelette'

export type Challenge = Pick<Goal, 'title' | 'startDate' | 'lengthDays' | 'target' | 'metric'> & {
  id: string
  type: ChallengeType
}

// listed in order of start date
const challenges: Challenge[] = [
  {
    title: 'Novel November',
    startDate: '2025-11-01',
    lengthDays: 30,
    target: 50000,
    metric: 'words',
    id: 'novel-november-2025',
    type: 'NovelNovember'
  },
  {
    title: 'The Eighty Hour Edit',
    startDate: '2026-01-01',
    lengthDays: 60,
    target: hoursToMinutes(80),
    metric: 'minutes',
     id: '80h-edit-2026',
     type: '80hEdit'
  },
  {
    title: 'Mid Year Novelette',
    startDate: '2026-07-01',
    lengthDays: 31,
    target: 15000,
    metric: 'words',
    id: 'mid-year-2026',
    type:'MidYearNovelette'
  },
  {
    title: 'Novel November',
    startDate: '2026-11-01',
    lengthDays: 30,
    target: 50000,
    metric: 'words',
    id: 'novel-november-2026',
    type: 'NovelNovember'
  },
  {
    title: 'The Eighty Hour Edit',
    startDate: '2027-01-01',
    lengthDays: 60,
    target: hoursToMinutes(80),
    metric: 'minutes',
     id: '80h-edit-2027',
     type: '80hEdit'
  },
]



export const getChallengeById = (id: string) => challenges.find((challenge) => challenge.id === id)

export const getCurrentChallenge = (challengeType?: ChallengeType) => {
  return challenges.find((challenge) => {
    const startDate = parseISO(challenge.startDate)
    const endDate = getChallengeEndDate(challenge.startDate, challenge.lengthDays)
    return isPast(startDate) && isFuture(endDate) && (!challengeType || challengeType === challenge.type) 
  })
}

export const getUpcomingChallenge = (challengeType?: ChallengeType) => {
  return challenges.find((challenge) => {
    const startDate = parseISO(challenge.startDate)
    return isFuture(startDate) && (!challengeType || challengeType === challenge.type)
  })
}

export const getPreviousChallenge = () => {
  return challenges.findLast((challenge) => {
    const endDate = getChallengeEndDate(challenge.startDate, challenge.lengthDays)
    return isPast(endDate)
  })
}
