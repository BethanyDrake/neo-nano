'use client'
import { SearchResult } from '@/lib/serverFunctions/forum/search/searchComments'
import RichTextDisplay from '@/lib/richText/RichTextDisplay'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import styles from './ResultItem.module.css'

export const ResultItem = ({ threadTitle, richText, id }: SearchResult) => {
  return (
    <div className={styles.ResultItem}>
      {/* A plain link, because this route redirects, and following that redirect with next/link can freeze the page. */}
      <a href={`/forum/comment/${id}`} className={[layoutElements.stretchedLink, styles.header].join(' ')}>
        {threadTitle}
      </a>
      <RichTextDisplay richText={richText} />
    </div>
  )
}
