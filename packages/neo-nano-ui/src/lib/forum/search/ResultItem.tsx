'use client'
import { SearchResult } from '@/lib/serverFunctions/forum/search/searchComments'
import RichTextDisplay from '@/lib/richText/RichTextDisplay'
import layoutElements from '@/lib/layoutElements/layoutElements.module.css'
import Link from 'next/link'
import styles from './ResultItem.module.css'

export const ResultItem = ({ threadTitle, richText, id }: SearchResult) => {
  return (
    <div className={styles.ResultItem}>
      <Link href={`/forum/comment/${id}`} className={[layoutElements.stretchedLink, styles.header].join(' ')}>
        {threadTitle}
      </Link>
      <RichTextDisplay richText={richText} />
    </div>
  )
}
