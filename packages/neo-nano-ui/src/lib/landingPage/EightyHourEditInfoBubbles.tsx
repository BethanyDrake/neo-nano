import { Column } from '../layoutElements/flexLayouts'
import { InfoBubble } from './InfoBubble'

export const EightyHourEditInfoBubbles = () => {
  return (
    <>
      <InfoBubble title="The Goal:" style={{ color: "black", backgroundColor: 'var(--primary-light)', borderColor: "var(--primary-vibrant)" }}>
        <p>
          Spend 80 hours editing in the new year, i.e. 80 minutes per day during January and February. 
        </p>
      </InfoBubble>

      <InfoBubble title="Why?" style={{}}>
        <ul>
          <Column>
            <li>get your manuscript ready for beta readers or submission</li>
            <li>{"fix all the things that weren't perfect in November"}</li>
          </Column>
        </ul>
      </InfoBubble>
    </>
  )
}
