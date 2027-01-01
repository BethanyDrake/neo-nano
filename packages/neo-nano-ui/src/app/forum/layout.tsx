import { Metadata } from 'next'
import { PropsWithChildren } from 'react'
import styles from '@/lib/forum/forum.module.css'

export const metadata: Metadata = {
  title: 'Forum',
  description: 'A place to chat, share your progress, or ask for help from other writers.',
}

const ForumLayout = ({ children }: PropsWithChildren) => <div className={styles.page}>{children}</div>

export default ForumLayout
