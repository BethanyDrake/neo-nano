import { render } from '@testing-library/react'
import { ThreadCard } from './ThreadCard'
import { buildThreadSummary } from './types/forum.builders'
import { subMinutes } from 'date-fns'
import { wrap } from 'souvlaki'
import { withReactQueryClient } from '@/tests/utils/withReactQueryClient'

describe('ThreadCard', () => {
  test('thread with comments', () => {
    const { getByText } = render(
      <ThreadCard
        thread={buildThreadSummary({
          authorDisplayName: 'Some Author',
          totalComments: 7,
          text: 'Some very long long long long comment text that will be truncated. Some very long long long long comment text that will be truncated.',
        })}
        topicId={''}
      />, {wrapper: wrap(withReactQueryClient())}
    )
    expect(
      getByText(
        'Some Author: Some very long long long long comment text that will be truncated. Some very long long long long com...',
      ),
    ).toBeInTheDocument()
    expect(getByText('6 replies')).toBeInTheDocument()
  })

  test('shows who started the thread and who replied last', () => {
    const { container } = render(
      <ThreadCard
        thread={buildThreadSummary({
          startedBy: 'Starter',
          lastReplyBy: 'Replier',
          latest: subMinutes(new Date(), 5),
          totalComments: 2,
          topicTitle: 'Dialogue',
        })}
        topicId={''}
      />,
    )
    expect(container).toHaveTextContent('Dialogue')
    expect(container).toHaveTextContent('Started by Starter')
    expect(container).toHaveTextContent('Last reply by Replier 5 minutes ago')
    expect(container).toHaveTextContent('1 reply')
  })

  test('thread without replies', () => {
    const { container } = render(
      <ThreadCard thread={buildThreadSummary({ startedBy: 'Starter', totalComments: 1 })} topicId={''} />,
    )
    expect(container).toHaveTextContent('Posted just now')
    expect(container).toHaveTextContent('0 replies')
    expect(container).not.toHaveTextContent('Last reply')
  })

  test('deleted thread', () => {
    const { getByText } = render(<ThreadCard thread={buildThreadSummary({ removalStatus: 'DELETED' })} topicId={''} />, {wrapper: wrap(withReactQueryClient())})
    expect(getByText('This thread has been deleted by the author')).toBeInTheDocument()
  })
})
