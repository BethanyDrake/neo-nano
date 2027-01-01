'use client'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAdd } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { BasicButton } from '../buttons/BasicButton'
import { useIsLoggedIn } from '../hooks/useIsLoggedIn'
import { CategorySummary } from '../serverFunctions/forum/getForumTopics'
import styles from './forum.module.css'

/** Threads belong to a topic, so ask for one before opening that topic's new thread form. */
export const NewThreadPicker = ({ categories }: { categories: CategorySummary[] }) => {
  const [isOpen, setIsOpen] = useState(false)
  const isLoggedIn = useIsLoggedIn()
  const router = useRouter()

  if (!isLoggedIn) {
    return (
      <Link prefetch={false} className={styles.primaryButton} href="/auth/login?returnTo=/forum">
        Log in to start a thread
      </Link>
    )
  }

  return (
    <>
      <button className={styles.primaryButton} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <FontAwesomeIcon icon={faAdd} /> New thread
      </button>
      {isOpen && (
        <form
          className={[styles.panel, styles.topicPicker].join(' ')}
          style={{ flexBasis: '100%' }}
          onSubmit={(event) => {
            event.preventDefault()
            const topicId = new FormData(event.currentTarget).get('topic')
            router.push(`/forum/${topicId}?newThread=true`)
          }}
        >
          <label htmlFor="new-thread-topic">What is it about?</label>
          <select id="new-thread-topic" name="topic" required defaultValue="">
            <option value="" disabled>
              Choose a topic
            </option>
            {categories.map(({ id, title, topics }) => (
              <optgroup key={id} label={title}>
                {topics?.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <BasicButton buttonProps={{ type: 'submit' }}>Continue</BasicButton>
          <BasicButton buttonProps={{ type: 'button', onClick: () => setIsOpen(false) }}>Cancel</BasicButton>
        </form>
      )}
    </>
  )
}
