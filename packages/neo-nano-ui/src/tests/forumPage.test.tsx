import { fireEvent, render } from '@testing-library/react'
import Forum from '@/app/forum/page'
import { getForumTopics } from '@/lib/serverFunctions/forum/getForumTopics'
import { getRecentlyUpdatedThreads } from '@/lib/serverFunctions/forum/getRecentlyUpdatedThreads'
import { AuthContext } from '@/lib/hooks/useIsLoggedIn'
import { buildThreadSummary } from '@/lib/types/forum.builders'
import { useRouter } from 'next/navigation'
import { vi } from 'vitest'
vi.mock('@/lib/serverFunctions/forum/getForumTopics')
vi.mock('@/lib/serverFunctions/forum/getRecentlyUpdatedThreads')
vi.mock('next/server')

describe('<Forum />', () => {
  beforeEach(() => {
    vi.mocked(getRecentlyUpdatedThreads).mockResolvedValue([buildThreadSummary({ id: '9', title: 'Recent Thread' })])
    vi.mocked(getForumTopics).mockResolvedValue([
      {
        id: '1',
        title: 'Some Category Title',
        topics: [
          {
            id: '2',
            title: 'Some Topic Title',
            description: 'some descripiton',
            icon: 'faPenFancy',
            category: '1',
            total_comments: 5,
            total_threads: 3,
            latest_activity: null,
          },
        ],
      },
    ])
  })

  it('displays the latest conversations, categories and topics', async () => {
    const { getByText } = render(await Forum())

    expect(getByText('Recent Thread'))
    expect(getByText('Some Category Title'))
    expect(getByText('Some Topic Title'))
    expect(getByText('some descripiton'))
    expect(getByText('5 comments'))
    expect(getByText('3 threads'))
  })

  it('asks for a topic when starting a thread', async () => {
    const push = vi.fn()
    vi.mocked(useRouter).mockReturnValue({ push } as unknown as ReturnType<typeof useRouter>)
    const { getByRole, getByLabelText } = render(
      <AuthContext.Provider value={{ isLoggedIn: true }}>{await Forum()}</AuthContext.Provider>,
    )
    fireEvent.click(getByRole('button', { name: 'New thread' }))
    fireEvent.change(getByLabelText('What is it about?'), { target: { value: '2' } })
    fireEvent.click(getByRole('button', { name: 'Continue' }))
    expect(push).toHaveBeenCalledWith('/forum/2?newThread=true')
  })

  it('asks guests to log in before starting a thread', async () => {
    const { getByRole } = render(await Forum())
    expect(getByRole('link', { name: 'Log in to start a thread' })).toBeInTheDocument()
  })
})
