'use client'
import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { useTopicContext } from '@/lib/context/TopicContext'
import { CreateThreadExtendableForm } from '@/lib/expandableForms/CreateThreadForm'
import { Category } from '@/lib/types/forum.types'
import { Column, Row } from '@/lib/layoutElements/flexLayouts'
import { THREADS_PER_PAGE } from '@/lib/misc'
import { ThreadSummary } from '@/lib/serverFunctions/forum/getThreads'
import { ThreadCard, ThreadList } from '@/lib/ThreadCard'
import Link from 'next/link'
import Pagination from 'rc-pagination'
import 'rc-pagination/assets/index.css'
import enUS from 'rc-pagination/lib/locale/en_US'
import styles from '@/lib/forum/forum.module.css'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { useEffect } from 'react'
import { setPreviouslySeenTopicThreads } from '@/lib/forum/previouslySeenComments'

type Topic = {
  id: string
  title: string
  description: string
}

const TopicPage = ({
  topic,
  category,
  isLoggedIn,
  isCreatingThread = false,
}: {
  topic: Topic
  category: Category
  isLoggedIn: boolean
  isCreatingThread?: boolean
}) => {
  const { threadsData: threads, onPageChange, currentPage, totalThreads, totalComments, isLoading } = useTopicContext()

  useEffect(() => {
      if (!isLoading) {
        setPreviouslySeenTopicThreads(topic.id, totalThreads, totalComments)
      }
    }, [isLoading, topic.id, totalComments, totalThreads])

  const breadcrumbItems = [{ href: '/forum', text: category.title }, { text: topic.title }]
  return (
    <FullWidthPage>
      <Column>
        <Row justifyContent="space-between">
          <Breadcrumbs breadcrumbItems={breadcrumbItems} />
          <Pagination
            locale={enUS}
            pageSize={THREADS_PER_PAGE}
            onChange={onPageChange}
            current={currentPage}
            total={totalThreads}
            disabled={isLoading}
            hideOnSinglePage
          />
        </Row>
        <p>{topic.description}</p>
        <ThreadList>
          {!isLoading && threads.length === 0 && (
            <p className={styles.empty}>No threads yet. Start the first one!</p>
          )}
          {threads.map((thread: ThreadSummary) => (
            <ThreadCard key={thread.id} topicId={topic.id} thread={thread} />
          ))}
        </ThreadList>

        {isLoggedIn ? (
          <CreateThreadExtendableForm initiallyOpen={isCreatingThread} />
        ) : (
          <div>
            <Link prefetch={false} className={styles.primaryButton} href={`/auth/login?returnTo=/forum/${topic.id}`}>
              Log in to start a thread
            </Link>
          </div>
        )}
      </Column>
    </FullWidthPage>
  )
}

export default TopicPage
