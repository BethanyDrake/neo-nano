import Page from '@/app/forum/[topic-id]/[thread-id]/page'
import { buildThread } from '@/lib/types/forum.builders'
import { getThreadWithComments } from '@/lib/serverFunctions/forum/getThreadWithComments'
import { render } from '@testing-library/react'
import { vi } from 'vitest'
import { wrap } from 'souvlaki'
import { withReactQueryClient } from './utils/withReactQueryClient'

vi.mock('@/lib/serverFunctions/forum/getThreadWithComments')
vi.mock('@/lib/serverFunctions/forum/getThreadReactions', () => ({ getThreadReactions: () => Promise.resolve({}) }))
vi.mock('@/lib/hooks/useIsLoggedIn')
describe('<ThreadPage />', () => {
  it('displays initial comments', async () => {
    vi.mocked(getThreadWithComments).mockResolvedValue({
      totalComments: 1,
      removalStatus: null,
      commentCardDataEntries: [
        {
          comment: {
            text: 'some comment text',
            richText: '<p>some rich text</p>',
            id: '2',
            createdAt: new Date(),
            removalStatus: null,
          },
          author: {
            id: '1',
            displayName: 'Some Name',
          },
          snapshots: [],
        },
      ],
      category: {
        title: 'Some Category',
        id: 'some-category-id',
      },
      topic: {
        id: 'some-topic-id',
        title: 'Some Topic',
        description: '',
        icon: 'faBoltLightning',
        category: '',
      },
      thread: buildThread(),
    })
    const { findByText } = render(
      await Page({
        params: Promise.resolve({ 'thread-id': 'some-thread-id' }),
        searchParams: Promise.resolve({ page: undefined }),
      }),
      { wrapper: wrap(withReactQueryClient()) },
    )

    expect(await findByText(/some rich text/))
    expect(await findByText(/Some Name/))
  })
})
