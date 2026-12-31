import { ClientSideOnly } from '@/lib/ClientSideOnly'
import { ChallengeCountDown } from '@/lib/landingPage/ChallengeCountDown'
import { GetStartedSection } from '@/lib/landingPage/GetStartedSection'
import { Centered, Column, Row } from '@/lib/layoutElements/flexLayouts'
import { GutteredPage } from '@/lib/layoutElements/GutteredPage'
import { TextLinePlaceHolder } from '@/lib/layoutElements/Placeholders'
import Image from 'next/image'
import { FeaturesSection } from '@/lib/landingPage/FeaturesSection'
import { InfoBubble } from '@/lib/landingPage/InfoBubble'
import { EightyHourEditInfoBubbles } from '@/lib/landingPage/EightyHourEditInfoBubbles'
import image from '@/lib/media/80h.png'

import { Metadata } from 'next'
import { Section } from '@/lib/layoutElements/Section'
import Link from 'next/link'
import { DotiContainer } from '@/lib/layoutElements/dotiContainer'

export const metadata: Metadata = {
  title: 'The Eighty Hour Edit',
  description: 'What next? Edit your novel in the new year!',
  openGraph: {
    title: 'The Eighty Hour Edit',
    description: 'What next? Edit your novel in the new year!',
    url: 'https://www.novel-november.com/challenges/80hEdit',
    siteName: 'Novel November',
    images: [{ url: image.src }],
  },
  keywords: [
    'writing month',
    'writing challenge',
    'nanowrimo',
    'novel writing',
    'write a novel in 30 days',
    'novelette',
    'novela',
    "writer's toolbox",
    'writing tools',
    'progress',
    'track your progress',
    'productivity',
    'motivation',
  ],
}
export default async function TheEightyHourEditPage() {
  return (
    <GutteredPage>
      <div style={{ textAlign: 'center' }}>
        <ClientSideOnly fallback={<TextLinePlaceHolder />}>
          <ChallengeCountDown />
        </ClientSideOnly>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Image
          fetchPriority="high"
          loading="eager"
          alt="Novel November"
          width={300}
          height={300}
          src={image}
          placeholder="blur"
        />
      </div>
      <Centered style={{ padding: '24px' }}>
        <InfoBubble title="What now?" style={{ border: '2px dashed var(--tertiary-vibrant)' }}>
          <p style={{ textAlign: 'center' }}>
            Finished a novel this November? Join us in January and February for <strong>The Eighty Hour Edit</strong>
          </p>
        </InfoBubble>
      </Centered>

      <Row style={{ flexWrap: 'wrap', alignItems: 'center', padding: '24px' }}>
        <EightyHourEditInfoBubbles />
      </Row>

      <h2>{"What's the 80 Hour Edit?"}</h2>

      <h3>Premise:</h3>
      <p>{'If you wrote a novel this November, then you might want to spend some time editing in the new year.'}</p>
      <p>{'Fix the major plotholes, rename the main character, and reduce the typos to a respectable number.'}</p>
      <h3>The Challenge:</h3>
      <ul>
        <li>80 hours</li>
        <li>60 days, starting January 1st</li>
        <li>Be focused. Be ruthless. Get it ready for the world.</li>
      </ul>

      <GetStartedSection challengeType="80hEdit" />
      <Column>
        <FeaturesSection />
      </Column>
      <Section title="Editing Resources">
        <Column>
          <Link href="https://reedsy.com/blog/how-to-revise-a-novel/">Reedsy: How to Revise a Novel</Link>
          <Link href="https://faq.brandonsanderson.com/knowledge-base/what-is-your-process-for-drafting-a-book/">
            Brandon Sanderson: Drafting and Revising
          </Link>
        </Column>
      </Section>
      <Section title="Editing Tools">
        <Column>
          <div>
            <Link href="https://hemingwayapp.com/">Hemingway Editor</Link>
            <p>
              {
                "The Hemingway Editor is a paid app (one off payment) that helps to identify uneceessary words and highlight complex sentences. It's got AI features, like everything these days, but the core of the app is non-ai."
              }
            </p>
          </div>
        </Column>
      </Section>

      <DotiContainer>
        Have more suggestions? Email{' '}
        <address>
          <a href="mailto:bethany@novel-november.com">bethany@novel-november.com</a>
        </address>
      </DotiContainer>
    </GutteredPage>
  )
}
