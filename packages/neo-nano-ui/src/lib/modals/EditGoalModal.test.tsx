import { fireEvent, render, waitFor } from '@testing-library/react'
import { updateGoal } from '../serverFunctions/goals/updateGoal'
import { EditGoalModal } from './EditGoalModal'
import { vi } from 'vitest'
import { withReactQueryClient } from '@/tests/utils/withReactQueryClient'
import { wrap } from 'souvlaki'
import { withModalContext } from '@/tests/utils/withModalContext'
import { getMyGoals } from '../serverFunctions/goals/getMyGoals'
vi.mock('../serverFunctions/goals/updateGoal')
vi.mock('@/lib/serverFunctions/goals/getMyGoals')

describe('EditGoalModal', () => {
  beforeEach(() => {
    vi.mocked(getMyGoals).mockResolvedValue([])
  })
  test('update title', async () => {
    vi.mocked(updateGoal).mockResolvedValue([])
    const { getByRole, queryByRole } = render(
        <EditGoalModal
          initialGoal={{
            id: 'goal-id',
            title: 'Old Title',
            target: 50000,
            visibility: 'public',
            lengthDays: 30,
            startDate: '2025-11-01',
            metric: 'words'
          }}
        />, {wrapper: wrap(withModalContext(), withReactQueryClient())}
    )
    fireEvent.click(getByRole('button', { name: 'edit goal' }))
    expect(getByRole('heading', { name: 'Update Goal' }))

    fireEvent.change(getByRole('textbox', { name: /Title/ }), { target: { value: 'New Title' } })

    fireEvent.click(getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(queryByRole('heading', { name: 'Update Goal' })).not.toBeInTheDocument()
    })
    expect(updateGoal).toHaveBeenCalledWith(
      'goal-id',
      expect.objectContaining({
        title: 'New Title',
        target: 50000,
        visibility: 'public',
      }),
    )
  })

    it('converts minutes to hours', async () => {
    vi.mocked(updateGoal).mockResolvedValue([])
    const { getByRole, queryByRole } = render(
        <EditGoalModal
          initialGoal={{
            id: 'goal-id',
            title: 'Old Title',
            target: 60,
            visibility: 'public',
            lengthDays: 30,
            startDate: '2025-11-01',
            metric: 'minutes'
          }}
        />, {wrapper: wrap(withModalContext(), withReactQueryClient())}
    )
    fireEvent.click(getByRole('button', { name: 'edit goal' }))
    expect(getByRole('heading', { name: 'Update Goal' }))

    expect(getByRole('spinbutton', { name: /target:/i })).toHaveValue(1)
    expect(getByRole('combobox', { name: /progress unit/i })).toHaveValue('hours')

    fireEvent.change(getByRole('spinbutton', { name: /target:/i }), { target: { value: '2' } })

    fireEvent.click(getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(queryByRole('heading', { name: 'Update Goal' })).not.toBeInTheDocument()
    })
    expect(updateGoal).toHaveBeenCalledWith(
      'goal-id',
      expect.objectContaining({
        title: 'Old Title',
        target: 120,
        visibility: 'public',
      }),
    )
  })
})
