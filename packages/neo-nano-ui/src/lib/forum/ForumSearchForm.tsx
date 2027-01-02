import Form from 'next/form'
import { BasicButton } from '../buttons/BasicButton'
import styles from './forum.module.css'

export const ForumSearchForm = ({ initialQuery }: { initialQuery?: string }) => (
  <Form action="/forum/search" role="search" className={styles.searchForm}>
    <input
      // start afresh when the query in the url changes
      key={initialQuery}
      type="search"
      name="q"
      aria-label="Search the forum"
      placeholder="Search the forum"
      defaultValue={initialQuery}
      required
    />
    <BasicButton buttonProps={{ type: 'submit' }}>Search</BasicButton>
  </Form>
)
