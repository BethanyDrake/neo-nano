import { Column } from '../layoutElements/flexLayouts'
import { InfoBubble } from './InfoBubble'

export const NovemberInfoBubbles = () => {
  return (
    <>
      <InfoBubble title="The Goal:" style={{ backgroundColor: 'var(--secondary-vibrant)', color: 'white' }}>
        <p>
          Write a full, completed draft of a 50,000 word novel during the month of November. No editing, no second
          guessing, no hesitation. Just write!
        </p>
      </InfoBubble>

      <InfoBubble title="Why?" style={{ border: '4px solid var(--primary-vibrant)' }}>
        <ul>
          <Column>
            <li>build good writing habits</li>
            <li>practise writing all parts of a novel</li>
            <li>finally get your story down on paper</li>
          </Column>
        </ul>
      </InfoBubble>
    </>
  )
}
