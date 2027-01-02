import { ThreadCard, ThreadList } from '@/lib/ThreadCard'
import { Centered, Column } from '@/lib/layoutElements/flexLayouts'
import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { getMyThreads } from '@/lib/serverFunctions/forum/getMyThreads'
import { BasicButton } from '@/lib/buttons/BasicButton'
import Link from 'next/link'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'

export default async function Page() {
  const myThreads = await getMyThreads()
  const breadcrumbItems = [{ href: '/forum', text: 'Forum' }, { text: 'My Threads' }]

  return (
    <FullWidthPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        {myThreads.length === 0 && (
          <>
            <p style={{ textAlign: 'center' }}>
              {"(There's nothing here because you haven't started any threads so far)."}
            </p>
            <Centered>
            <Link href="/forum/introductions">
                <BasicButton>Introduce Myself</BasicButton>
            </Link>
            </Centered>
          </>
        )}
        {myThreads.length > 0 && (
          <ThreadList>
            {myThreads.map((thread) => (
              <ThreadCard key={thread.id} thread={thread} topicId={thread.topic} />
            ))}
          </ThreadList>
        )}
      </Column>
    </FullWidthPage>
  )
}
