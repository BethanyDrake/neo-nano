import { ClientSideOnly } from '@/lib/ClientSideOnly'
import { ChallengeCountDown } from '@/lib/landingPage/ChallengeCountDown'
import { GetStartedSection } from '@/lib/landingPage/GetStartedSection'
import { Centered, Column, Row } from '@/lib/layoutElements/flexLayouts'
import { GutteredPage } from '@/lib/layoutElements/GutteredPage'
import { TextLinePlaceHolder } from '@/lib/layoutElements/Placeholders'
import Image from 'next/image'
import logoV4 from '@/lib/media/logo-v4.png'
import { NovemberEventSchema, MidYearNoveletteEventSchema } from '@/lib/landingPage/schema.org'
import { ProjectHighlight } from '@/lib/landingPage/ProjectHighlight'
import { getFeaturedProject } from '@/lib/serverFunctions/projects/getFeaturedProject'
import { DotiDivider } from '@/lib/layoutElements/dotiContainer'
import { FeaturesSection } from '../lib/landingPage/FeaturesSection'
import { InfoBubble } from '@/lib/landingPage/InfoBubble'
import { Sitemap } from '@/lib/landingPage/Sitemap'
import { EightyHourEditInfoBubbles } from '@/lib/landingPage/EightyHourEditInfoBubbles'
import Link from 'next/link'

export default async function Home() {
  const featuredProject = await getFeaturedProject()
  return (
    <GutteredPage>
      <div style={{ textAlign: 'center' }}>
        <Image
          fetchPriority="high"
          loading="eager"
          alt="Novel November"
          width={300}
          height={300}
          src={logoV4}
          placeholder="blur"
        />
        <h1>Novel November</h1>
        <div style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>Write 50,000 words in 30 days</div>
      </div>
      <Centered style={{ padding: '24px' }}>
        <InfoBubble title="What now?" style={{ border: '2px dashed var(--tertiary-vibrant)' }}>
          <p style={{ textAlign: 'center' }}>
            Join us in January and February for <Link href={'/challenges/80hEdit'}>The Eighty Hour Edit</Link>
          </p>
        </InfoBubble>
      </Centered>

      <div style={{ textAlign: 'center' }}>
        <ClientSideOnly fallback={<TextLinePlaceHolder />}>
          <ChallengeCountDown />
        </ClientSideOnly>
      </div>
      <Row style={{ flexWrap: 'wrap', alignItems: 'center', padding: '24px' }}>
        <EightyHourEditInfoBubbles />
      </Row>
      <details>
        <NovemberEventSchema />
        <summary>
          <h2>{"What's Novel November?"}</h2>
        </summary>
        <h3>History:</h3>
        <p>
          {
            "Previously, 'National Novel Writing Month' (NaNoWriMo) was a world-wide writing challenge run by a non-profit organisation. The official website and forums shut down in March 2025, but the challenge lives on."
          }
        </p>
        <h3>The Challenge:</h3>
        <ul>
          <li>50,000 words</li>
          <li>30 days, starting November 1st</li>
          <li>A full, completed draft of a new novel</li>
          <li>No editing, no second guessing, no hesitation.</li>
        </ul>
      </details>

      <details>
        <summary>
          <h2>{"What's the 80 Hour Edit?"}</h2>
        </summary>
        <h3>Premise:</h3>
        <p>{'If you wrote a novel this November, then you might want to spend some time editing in the new year.'}</p>
        <p>{'Fix the major plotholes, rename the main character, and reduce the typos to a respectable number.'}</p>
        <h3>The Challenge:</h3>
        <ul>
          <li>80 hours</li>
          <li>60 days, starting January 1st</li>
          <li>Be focused. Be ruthless. Get it ready for the world.</li>
        </ul>
      </details>

      <details>
        <MidYearNoveletteEventSchema />
        <summary>
          <h2>{"What's the Mid-Year Novelette?"}</h2>
        </summary>
        <h3>Premise:</h3>
        <p>{"November doesn't work for you? 50,000 words isn't the right target? Just want to write more?"}</p>
        <p>
          {
            'The Mid-Year Novelette is a more flexible, less intense alternative to the main writing challenge. The default word target is set at 15K, but choose whatever works for you.'
          }
        </p>
        <h3>The Challenge:</h3>
        <ul>
          <li>15,000 words (or whatever)</li>
          <li>31 days, starting July 1st</li>
        </ul>
      </details>
      <GetStartedSection />
      <Column>
        <FeaturesSection />
      </Column>
      <DotiDivider />
      {featuredProject && <ProjectHighlight project={featuredProject.project} user={featuredProject.user} />}

      <DotiDivider />
      <Sitemap />
    </GutteredPage>
  )
}
