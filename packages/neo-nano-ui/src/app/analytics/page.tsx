import { TrophyCounts } from '@/lib/analytics/AwardCounts'
import FunnelSummaryChart from '@/lib/analytics/FunnelSummaryChart'
import { GutteredPage } from '@/lib/layoutElements/GutteredPage'
import { Centered, Column } from '@/lib/layoutElements/flexLayouts'
import { Section } from '@/lib/layoutElements/Section'
import { getPyramidData } from '@/lib/serverFunctions/analytics/getPyramidData'
import { getTrophyCounts } from '@/lib/serverFunctions/analytics/getTrophyCounts'
import { Metadata } from 'next'
import { getCurrentChallenge, getPreviousChallenge } from '@/lib/challenges'
import { plural1 } from '@/lib/misc'
import { DotiContainer } from '@/lib/layoutElements/dotiContainer'

export const metadata: Metadata = {
  title: 'Analytics',
  description: 'Challenge outcomes: see how much we wrote and what badges we earned!',
}

const Page = async () => {
  const [awardCounts, milestoneUserCounts] = await Promise.all([getTrophyCounts(), getPyramidData()])
  const currentChallenge = getCurrentChallenge()
  const previousChallenge = getPreviousChallenge()
  console.log(milestoneUserCounts)
  return (
    <GutteredPage>
      <Column>
        <Centered>
          <h1>Analytics</h1>
        </Centered>
        <DotiContainer>
          {currentChallenge && (
            <p>
              This page shows the analytics for <strong>{currentChallenge?.title}</strong> which started on{' '}
              {currentChallenge.startDate} and will fun for {plural1(currentChallenge.lengthDays ?? 0, 'day')}.
            </p>
          )}
          {!currentChallenge && previousChallenge && (
            <p>
              This page shows the analytics for <strong>{previousChallenge.title}</strong> which started on{' '}
              {previousChallenge.startDate} and ran for {plural1(previousChallenge?.lengthDays ?? 0, 'day')}.
            </p>
          )}
          .
        </DotiContainer>

        <Section title="Pyramid of Progress">
          <Centered>
            <FunnelSummaryChart milestoneUserCounts={milestoneUserCounts} />
          </Centered>
        </Section>
        <Section title="Trophies Awarded">
          <TrophyCounts awardCounts={awardCounts} />
        </Section>
      </Column>
    </GutteredPage>
  )
}

export default Page
