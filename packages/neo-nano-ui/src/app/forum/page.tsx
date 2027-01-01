import * as Icons from '@fortawesome/free-solid-svg-icons'
import { getForumTopics } from '@/lib/serverFunctions/forum/getForumTopics'
import { getRecentlyUpdatedThreads } from '@/lib/serverFunctions/forum/getRecentlyUpdatedThreads'
import { connection } from 'next/server'
import Link from 'next/link'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { TopicCard } from '@/lib/forum/TopicCard'
import { ForumSearchForm } from '@/lib/forum/ForumSearchForm'
import { NewThreadPicker } from '@/lib/forum/NewThreadPicker'
import { ThreadCard, ThreadList } from '@/lib/ThreadCard'
import styles from '@/lib/forum/forum.module.css'

const LATEST_CONVERSATIONS = 5

const Forum = async () => {
  await connection()
  const [categories, latestThreads] = await Promise.all([
    getForumTopics(),
    getRecentlyUpdatedThreads(LATEST_CONVERSATIONS),
  ])

  return (
    <FullWidthPage>
      <div className={styles.header}>
        <h1>Forum</h1>
        <ForumSearchForm />
        <NewThreadPicker categories={categories} />
      </div>

      <section>
        <div className={styles.sectionHeader}>
          <h2>Latest conversations</h2>
          <div className={styles.links}>
            <Link href="/forum/my-threads">My threads</Link>
            <Link href="/forum/recent">See all</Link>
          </div>
        </div>
        <ThreadList>
          {latestThreads.length === 0 && (
            <p className={styles.empty}>No conversations yet. Pick a topic below and start the first one.</p>
          )}
          {latestThreads.map((thread) => (
            <ThreadCard key={thread.id} thread={thread} topicId={thread.topic} />
          ))}
        </ThreadList>
      </section>

      <section>
        <div className={styles.sectionHeader}>
          <h2>Topics</h2>
        </div>
        <div className={styles.categories}>
          {categories.map(({ id, title, topics }) => (
            <div key={id} className={styles.panel}>
              <h3>{title}</h3>
              {topics?.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topicId={topic.id}
                  title={topic.title}
                  description={topic.description}
                  icon={Icons[topic.icon]}
                  totalThreads={topic.total_threads}
                  totalComments={topic.total_comments}
                  latestActivity={topic.latest_activity}
                />
              ))}
            </div>
          ))}
        </div>
      </section>
    </FullWidthPage>
  )
}

export default Forum
