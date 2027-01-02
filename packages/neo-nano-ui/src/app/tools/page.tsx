import { Centered, Column } from '@/lib/layoutElements/flexLayouts'
import { GutteredPage } from '@/lib/layoutElements/GutteredPage'
import Image from 'next/image'
import Link from 'next/link'
import classNames from './tools.module.css'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import focusClock from '@/lib/tools/focusClockTool/focus-clock.png'
import sprintTimer from '@/lib/tools/sprintTimerTool/sprint-timer.png'
import abacus from '@/lib/tools/wordCountTool/abacus.png'
import milestones from '@/lib/tools/editingMilestones/milestones.png'
import liveSprints from '@/lib/tools/liveWritingSprints/live-sprint.png'
import prompts from '@/lib/tools/promptTool/prompts.svg'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import { liveSprintsFlag } from '@/lib/flags'

const ToolCard = ({
  toolName,
  imageSrc,
  id,
  description,
}: {
  id: string
  toolName: string
  imageSrc: string | StaticImport
  description: string
}) => {
  return (
    <div className={classNames.card}>
      <Link href={`/tools/${id}`} className={layoutElements.stretchedLink}>
          <h2>{toolName}</h2>
         </Link>
        <Image alt={description} width={100} height={100} src={imageSrc} />
        <div style={{width: '100%'}} id={description} className={classNames.description}>
          {description}
        </div>
   
    </div>
  )
}

const ToolsPage = async () => {
  const liveSprintsFeature = await liveSprintsFlag() as boolean
  console.log(liveSprintsFeature)
  return (
      <GutteredPage>
        <Column>
        <Centered>
          <h1>Toolbox</h1>
        </Centered>
        <div className={classNames.container}>
            <ToolCard
            description={'Just start writing, and log the time after.'}
            id={'focus-clock'}
            toolName="Focus Clock"
            imageSrc={focusClock}
          />
          <ToolCard
            description={'Set a timer, then see how many words you can write!'}
            id={'timer'}
            toolName="Sprint Timer"
            imageSrc={sprintTimer}
          />
          <ToolCard
            description={'Calculate your word count.'}
            id={'word-count'}
            toolName="Word Counter"
            imageSrc={abacus}
          />
          
           <ToolCard
            description={'Write with others; compete for the highest word count!'}
            id={'live-sprints'}
            toolName="Live Sprints"
            imageSrc={liveSprints}
          />

          <ToolCard
            description={'Brainstorming prompts every day in October'}
            id={'prompts'}
            toolName="Brainstorming Prompts"
            imageSrc={prompts}
          />

          <ToolCard
            description={'Weekly editing milestones for January and Febuary'}
            id={'milestones'}
            toolName="Editing Milestones"
            imageSrc={milestones}
          />
        </div>
        </Column>
      </GutteredPage>
  )
}

export default ToolsPage
