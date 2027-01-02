'use client'
import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { TextButton } from '@/lib/buttons/BasicButton'
import { CommentCard } from '@/lib/commentCards/CommentCard'
import { useThreadContext } from '@/lib/context/ThreadContext'
import { ExpandableAddCommentForm } from '@/lib/expandableForms/AddCommentForm'
import { Category, Thread, Topic } from '@/lib/types/forum.types'
import { Column, Row } from '@/lib/layoutElements/flexLayouts'
import { COMMENTS_PER_PAGE } from '@/lib/misc'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'
import Pagination from 'rc-pagination'
import 'rc-pagination/assets/index.css'
import enUS from 'rc-pagination/lib/locale/en_US'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { useIsLoggedIn } from '@/lib/hooks/useIsLoggedIn'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useRef } from 'react'
import styles from '@/lib/forum/forum.module.css'
import { setPreviouslySeenThreadComments } from '@/lib/forum/previouslySeenComments'

const scrollToComment = (id: string) =>
  document.getElementById(`comment-${id}`)?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })

export const ThreadPage = ({
  thread,
  topic,
  category,
  targetCommentId,
}: {
  thread: Thread
  topic: Topic
  category: Category
  // comment to scroll to and highlight, e.g. when arriving from search
  targetCommentId?: string
}) => {

  const isLoggedIn = useIsLoggedIn()

  const { commentsData, onPageChange, currentPage, totalComments, isLoading, isLocked } = useThreadContext()

   const breadcrumbItems = [
    { href: '/forum', text: category.title },
    { href: `/forum/${topic.id}`, text: topic.title },
  ]

  const replies = Math.max(0, totalComments - 1)
  const lastPage = Math.max(1, Math.ceil(totalComments / COMMENTS_PER_PAGE))
  const pendingScroll = useRef<string | undefined>(targetCommentId)

  useEffect(() => {
    // wait until the page containing the comment has loaded
    if (isLoading || !pendingScroll.current || commentsData.length === 0) return
    if (pendingScroll.current === 'newest') {
      if (currentPage !== lastPage) return
      scrollToComment(commentsData[commentsData.length - 1].comment.id)
    } else {
      scrollToComment(pendingScroll.current)
    }
    pendingScroll.current = undefined
  }, [commentsData, currentPage, isLoading, lastPage])

  const jumpToNewest = () => {
    if (currentPage === lastPage && commentsData.length > 0) {
      scrollToComment(commentsData[commentsData.length - 1].comment.id)
      return
    }
    pendingScroll.current = 'newest'
    onPageChange(lastPage)
  }

  useEffect(() => {
    if (!isLoading) {
      setPreviouslySeenThreadComments(thread.id, totalComments)
    }
  }, [totalComments, thread.id, isLoading])
  return (
    <FullWidthPage>
      <Column>
        <Row justifyContent="space-between">
          <Breadcrumbs breadcrumbItems={breadcrumbItems} />
          <Pagination
            locale={enUS}
            pageSize={COMMENTS_PER_PAGE}
            onChange={onPageChange}
            current={currentPage}
            total={totalComments}
            disabled={isLoading}
            hideOnSinglePage
          />
        </Row>
        <div>
          <h1>
            {thread.title} {isLocked && <FontAwesomeIcon title="Locked" icon={faLock} />}
          </h1>
          <div className={styles.meta} style={{ marginTop: '8px' }}>
            <span>{replies === 1 ? '1 reply' : `${replies} replies`}</span>
            {replies > 0 && (
              <span>
                <TextButton buttonProps={{ onClick: jumpToNewest }}>Jump to newest</TextButton>
              </span>
            )}
          </div>
        </div>
        <div className={styles.panel}>
          {commentsData.map(({ comment, author, snapshots }) => (
            <div key={comment.id} id={`comment-${comment.id}`}>
              <CommentCard
                comment={comment}
                author={author}
                snapshots={snapshots}
                // ids inside `thread` can arrive as numbers
                isThreadStarter={String(author.id) === String(thread.author)}
                isHighlighted={comment.id === targetCommentId}
              />
            </div>
          ))}
        </div>
        <Row justifyContent="right">
          <Pagination
            pageSize={COMMENTS_PER_PAGE}
            onChange={onPageChange}
            current={currentPage}
            total={totalComments}
            disabled={isLoading}
            hideOnSinglePage
          />
        </Row>

        {!isLocked && isLoggedIn && <ExpandableAddCommentForm />} 
        {!isLocked && !isLoggedIn && (
          <div>
            <Link
              prefetch={false}
              className={styles.primaryButton}
              href={`/auth/login?returnTo=/forum/${topic.id}/${thread.id}`}
            >
              Log in to comment
            </Link>
          </div>
        )}
      </Column>
    </FullWidthPage>
  )
}
