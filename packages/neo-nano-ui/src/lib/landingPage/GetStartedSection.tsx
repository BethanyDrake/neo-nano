'use client'

import { BasicButton } from '@/lib/buttons/BasicButton'
import { Column, Row } from '@/lib/layoutElements/flexLayouts'
import Link from 'next/link'
import styles from './page.module.css'
import { useHasActiveOrUpcomingGoal } from '@/lib/hooks/useHasActiveOrUpcomingGoal'
import { ChallengeType, getCurrentChallenge, getUpcomingChallenge } from '../challenges'
import { joinChallenge } from '@/lib/serverFunctions/goals/joinCurrentChallenge'
import { useLoadableOnClick } from '../buttons/usLoadableOnClick'
import { useRouter } from 'next/navigation'
import { DotiContainer } from '../layoutElements/dotiContainer'
import { useIsLoggedIn } from '../hooks/useIsLoggedIn'
import { useQueryClient } from '@tanstack/react-query'

const getChallengeToJoin = (challengeType?: ChallengeType) => {
  const currentChallenge = getCurrentChallenge(challengeType)
  return currentChallenge || getUpcomingChallenge(challengeType)
}

const JoinChallengeButton = ({ challengeType }: { challengeType?: ChallengeType }) => {
  const router = useRouter()
  const challengeToJoin = getChallengeToJoin(challengeType)
  const queryClient = useQueryClient()

  const { onClick, isLoading } = useLoadableOnClick(() => {
    if (!challengeToJoin) throw Error()
    return joinChallenge(challengeToJoin.id).then(() => {
      queryClient.invalidateQueries({ queryKey: ['my-goals'] })
      router.push('/profile')
    })
  })
  return (
    <BasicButton buttonProps={{ onClick }} isLoading={isLoading}>
      Join {challengeToJoin?.title}
    </BasicButton>
  )
}

const ActionButtons = ({ challengeType }: { challengeType?: ChallengeType }) => {
  const isLoggedIn = useIsLoggedIn()
  const { hasActiveOrUpcomingGoal, isLoading: hasActiveGoalLoading } = useHasActiveOrUpcomingGoal()

  if (hasActiveGoalLoading) return null

  if (!isLoggedIn) {
    return (
      <Column>
        <Row>
          <Link prefetch={false} href="/auth/login?screen_hint=signup">
            <BasicButton>Sign up</BasicButton>
          </Link>
          <Link prefetch={false} href="/auth/login">
            <BasicButton>Log in</BasicButton>
          </Link>
        </Row>
        <Row>
          <Link className={styles['text-link']} href="/forum">
            Browse forums as guest
          </Link>
        </Row>
      </Column>
    )
  }
  if (hasActiveOrUpcomingGoal)
    return (
      <Row>
        <Link href="/forum">
          <BasicButton>Browse Forum</BasicButton>
        </Link>
        <Link href="/profile">
          <BasicButton>Update Progress</BasicButton>
        </Link>
      </Row>
    )
  return (
    <Column alignItems="center">
      <JoinChallengeButton challengeType={challengeType} />
      or
      <Link href="/forum">
        <BasicButton>Browse Forum</BasicButton>
      </Link>
    </Column>
  )
}

export const GetStartedSection = ({ challengeType }: { challengeType?: ChallengeType }) => {
  const { hasActiveOrUpcomingGoal } = useHasActiveOrUpcomingGoal()

  return (
    <DotiContainer>
      <section>
        <Column gap="16px">
          <h2 className={styles['section-header']} style={{ textAlign: 'center' }}>
            {hasActiveOrUpcomingGoal ? 'Welcome back!' : 'Get Started'}
          </h2>
          <ActionButtons challengeType={challengeType} />
        </Column>
      </section>
    </DotiContainer>
  )
}
