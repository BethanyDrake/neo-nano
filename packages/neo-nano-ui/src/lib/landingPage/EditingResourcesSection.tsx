import Link from 'next/link'
import { Column } from '../layoutElements/flexLayouts'
import { Section } from '../layoutElements/Section'
import { DotiContainer } from '../layoutElements/dotiContainer'

export const EditingResourcesSection = () => {
  return (
    <>
     <Section title="Editing Resources">
        <Column>
          <Link href= '/tools/editing-roadmap'>The Editing Roadmap</Link>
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

        <Section title="Books on Editing">
        <Column>
          <div><Link href="https://www.amazon.com.au/Fiction-Editing-Writers-P-S-Dobie-ebook/dp/B07WJM38PC?th=1/">{"Fiction Editing: A Writer's Roadmap"}</Link> by P.S. Dobie</div>
          <div><Link href="https://www.amazon.com.au/Complete-Revision-Workbook-Writers-Polished/dp/1733624007/">{"The Complete Revision Workbook for Writers: Tools for a Polished Novel"}</Link> by Arielle Haughee</div>
          <div><Link href="https://www.mattbell.com/refuse-to-be-done">{"Refuse to Be Done"}</Link> by Matt Bell</div>
          
        </Column>
      </Section>
      </Section>

      <DotiContainer>
        Have more suggestions? Email{' '}
        <address>
          <a href="mailto:bethany@novel-november.com">bethany@novel-november.com</a>
        </address>
      </DotiContainer>
    </>
  )
}
