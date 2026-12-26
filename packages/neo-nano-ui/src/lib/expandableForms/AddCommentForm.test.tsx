import { fireEvent, render, waitFor } from '@testing-library/react'
import { ExpandableAddCommentForm, ReplyToCommentForm } from './AddCommentForm'
import { ThreadContextProvider } from '../context/ThreadContext'
import { addThreadComment } from '@/lib/serverFunctions/forum/addThreadComment'
import { getThreadWithComments } from '../serverFunctions/forum/getThreadWithComments'
import { vi } from 'vitest'
import { buildCommentDataEntry, CommentActionContext, CommentCardContext } from '../commentCards/CommentCard'
import { wrap } from 'souvlaki'
import { withReactQueryClient } from '@/tests/utils/withReactQueryClient'

vi.mock('@/lib/serverFunctions/forum/addThreadComment')
vi.mock('@/lib/serverFunctions/forum/getThreadWithComments')

describe('<AddCommentForm />', () => {
  test('add a comment', async () => {
    // @ts-expect-error test file
    vi.mocked(addThreadComment).mockResolvedValue({ totalComments: 2 })
    // @ts-expect-error test file
    vi.mocked(getThreadWithComments).mockResolvedValue({ totalComments: 0, commentCardDataEntries: [] })
    const { getByRole, queryByRole, findByTestId, findByRole } = render(
      <ThreadContextProvider
        initialTotalComments={0}
        initialComments={[]}
        threadId={'thread-id'}
        initialIsLocked={false}
      >
        <ExpandableAddCommentForm />
      </ThreadContextProvider>,
      { wrapper: wrap(withReactQueryClient()) },
    )
    fireEvent.click(getByRole('button', { name: 'Add Comment' }))
    fireEvent.input(await findByTestId('mock-rich-text-editor'), { target: { value: 'Some comment.' } })
    fireEvent.click(await findByRole('button', { name: 'Post!' }))

    await waitFor(() => {
      expect(addThreadComment).toHaveBeenCalledWith('thread-id', 'Some comment.', '<p>Some comment.</p>')
    })

    await waitFor(() => {
      expect(getThreadWithComments).toHaveBeenCalled()
    })

    await waitFor(() => {
      expect(queryByRole('button', { name: 'Post!' })).not.toBeInTheDocument()
    })
  })

  test('cant add an empty comment', async () => {
    // @ts-expect-error testf file
    vi.mocked(getThreadWithComments).mockResolvedValue({ totalComments: 0, commentCardDataEntries: [] })
    const { getByRole, findByText, findByRole } = render(
      <ThreadContextProvider
        initialTotalComments={0}
        initialComments={[]}
        threadId={'thread-id'}
        initialIsLocked={false}
      >
        <ExpandableAddCommentForm />
      </ThreadContextProvider>,
      { wrapper: wrap(withReactQueryClient()) },
    )
    fireEvent.click(getByRole('button', { name: 'Add Comment' }))
    fireEvent.click(await findByRole('button', { name: 'Post!' }))

    expect(await findByText("Can't post an empty comment."))
    expect(addThreadComment).not.toHaveBeenCalled()
  })

  test('reply to an existing comment', async () => {
    // @ts-expect-error test file
    vi.mocked(addThreadComment).mockResolvedValue({ totalComments: 2 })
    // @ts-expect-error test file
    vi.mocked(getThreadWithComments).mockResolvedValue({ totalComments: 0, commentCardDataEntries: [] })
    const cancelAction = vi.fn()
    const { findByRole } = render(
      <ThreadContextProvider
        initialTotalComments={0}
        initialComments={[]}
        threadId={'thread-id'}
        initialIsLocked={false}
      >
        <CommentCardContext.Provider
          value={{
            comment: buildCommentDataEntry({ id: 'comment-id', text: 'Some comment text' }),
            author: { id: 'user-id', displayName: 'Display Name' },
            snapshots: [],
          }}
        >
          <CommentActionContext value={{ activeAction: 'reply', setActiveAction: vi.fn(), cancelAction }}>
            <ReplyToCommentForm />
          </CommentActionContext>
        </CommentCardContext.Provider>
      </ThreadContextProvider>,
      { wrapper: wrap(withReactQueryClient()) },
    )
    fireEvent.click(await findByRole('button', { name: 'Post!' }))

    await waitFor(() => {
      expect(addThreadComment).toHaveBeenCalledWith(
        'thread-id',
        'Replying to Display Name:\nSome comment text\n↩️',
        '<p><em>Replying to Display Name:</em></p><blockquote>Some comment text</blockquote><p>↩️</p>',
      )
    })
    expect(cancelAction).toHaveBeenCalled()
  })
})
