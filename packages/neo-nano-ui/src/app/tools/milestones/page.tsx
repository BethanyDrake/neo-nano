import { GutteredPage } from '@/lib/layoutElements/GutteredPage'
import styles from '@/lib/tools/editingMilestones/milestones.module.css'
import { Column } from '@/lib/layoutElements/flexLayouts'


const MilestonePage = () => {
  return (
    <GutteredPage>
      <Column gap="0" className={styles.MilestonePage}>
      <h1>Editing Roadmap</h1>
      <h2>Week 1</h2>
      <p>
        <strong>In the first week, do a quick read.</strong> Make a list of first impressions—what strikes you about the
        novel? Try to make it no more than a page, total.{' '}
      </p>
      <ul>
        <li>
          {
            'Write the sales blurb, jacket copy, or query letter. See if it reflects the novel. If it doesn’t, that might be a sign that your basic premise is flawed or needs revision.'
          }
        </li>
        <li>
          {
            'Do not edit. Do not stop the read through to make changes. Do not jump on some "quick edits". If you have a great idea for a change, write it down on your list of first impressions. '
          }
        </li>
        <li>
          {
            "Print your book out or put it on your e-reader. Seeing your work in a different mode will help your editor's eye open. "
          }
        </li>
      </ul>
      <h2>Week 2</h2>
      <p>
        <strong>In the second week, come up with a plan.</strong> Think about your story structure (3 act?) and what you
        have achieved or where you have missed the mark. On this second read through, begin to document your revisions
        as (major/minor OR color code them as Plot (blue), Setting (green), Character (orange), Other (pink))
      </p>
      <ul>
        <li>
          {
            "If you're having a hard time seeing where you have missed the mark, consider looking at genre expectations, are you meeting the reader's needs? (i.e., if you’re writing a romance, is there a happily ever after? If not, what do you give the reader instead—are you writing literary fiction, perhaps?) "
          }
        </li>
        <li>
          {
            "If you are writing for a specific age group, is the vocabulary appropriate? Does the manuscript's word count fall into publishing norms for that category? "
          }
        </li>
        <li>
          {
            'Assess your main characters. Who are they, what’s interesting about them to the reader, and how do they change? '
          }
        </li>
        <li>{'Still no changes are made, just documenting and organizing the changes you think are needed. '}</li>
        <li>{'It can sometimes be helpful to use [Chapter #, page #, problem #] label on the issues.'}</li>
        <li>
          {
            'Document repetitions you noticed in your word choice (everyone has favored terms), ambiguities, and other author quirks to highlight for a line edit later. '
          }
        </li>
      </ul>

      <h2>Week 3</h2>
      <p>
        <strong>In the third week, review revision plan and create scene cards.</strong> Finalize your edit plan.
      </p>
      <ul>
        <li>
          {
            'If you haven’t already, create scene cards to map out your plot. Include the scene number, location (of the action), and a brief description of what happens (characters involved, goal and conflict of scene). '
          }
        </li>
        <li>
          {
            'Review your revision comments, and your scene list and ask yourself if the scenes be rearranged to achieve greater drama or a more compelling flow. Does each scene earn its keep? What is the core conflict or tension? Do characters have short-term goals to keep the reader turning pages? '
          }
        </li>
        <li>
          {
            'Begin to consider your list of revisions as a whole, and strategize how one change (i.e, removal of a character) could fix multiple revision needs.'
          }
        </li>
        <li>
          {
            'Write an edit plan, or game plan, for your scenes (sticky notes are helpful!). You can be specific, or open-ended (i.e., "MC needs to be angry in this scene")'
          }
        </li>
      </ul>
      <h2>Weeks 4-6</h2>
      <p>
        <strong>In the fourth, fifth, and sixth weeks rewrite your entire manuscript</strong>
        {" (don't just copy/paste or edit the original document). Start fresh!"}
      </p>
      <ul>
        <li>{'Work through your edit plan, scene by scene, chapter by chapter.'}</li>
        <li>
          {
            "If new revision ideas/needs arise, list them in a new separate document to be tackled in a later draft. Don't let ideas slow you down! (i.e., adding a dragon attacking the town in chapter 3 means I need to hint at dragons existing in chapter 1)."
          }
        </li>
      </ul>

      <h2>Week 7</h2>
      <p>
        <strong>In the seventh week, polish your prose with a line edit.</strong>{' '}
        {'Read your revised novel by changing the font type (to help with reading as a fresh set of eyes). '}
      </p>
      <ul>
        <li>{'Read your work aloud again, maybe use a text to speech tool.'}</li>
        <li>{'Review and change poorly constructed sentences, awkward phrasing, words that just sound odd.'}</li>
        <li>{'Remove overuse of adverbs, adjectives, and dialogue tags. '}</li>
        <li>{'Strengthen verbs and eliminate passive voice.'}</li>
        <li>{'Remove unintentional repetitions and ambiguities.'}</li>
        <li>{'Address spelling, punctuation, and grammar. '}</li>
      </ul>
      <h2>Week 8</h2>
      <p>
        <strong>{'In the eighth week, do a final proofread.'}</strong>
        {' Run one last read-through to check for typos, widows, and orphans. '}
      </p>
      <ul>
        <li>
          Format the manuscript according to convention (double-spaced, twelve-point font, one-inch margins, page
          numbers, drop caps, chapter breaks, section breaks, format written communication (texts/emails/letters) in
          story, create a logical file name).
        </li>
        <li>
          {
            'Then, once the document is "final", read through the manuscript in PDF format to catch all the little typos, widows, orphans, runts, rivers, ladders, and bad breaks that have come up during the revision process. '
          }
        </li>
      </ul>
      </Column>
    </GutteredPage>
  )
}

export default MilestonePage
