import { fireEvent, render, waitFor } from '@testing-library/react'
import { UpdateWordCount } from './UpdateWordCount'
import { getDateAsString } from '../misc'
import { startOfToday } from 'date-fns'
import { updateGoalProgress } from '../serverFunctions/goals/updateGoalProgress'
import { buildGoal } from '../types/forum.builders'
import { vi } from 'vitest'
import { buildUserAward } from '../types/profile.types'
import { wrap } from 'souvlaki'
import { withNewAwardModal } from '@/tests/utils/withNewAwardModal'
import { toast } from 'react-toastify'
import { withReactQueryClient } from '@/tests/utils/withReactQueryClient'
vi.mock('@/lib/serverFunctions/goals/updateGoalProgress')
vi.mock('@/lib/serverFunctions/goals/getMyGoals')
vi.mock('react-toastify')

describe('<UpdateWordCount />', () => {
  test('update goal progress', async () => {
    vi.mocked(updateGoalProgress).mockResolvedValue({ updatedGoal: buildGoal(), claimedAwards: [] })
    const { getByRole } = render(
      <UpdateWordCount
        setRecords={vi.fn()}
        isCumulative={false}
        id={'goal-id'}
        records={[null]}
        startDate={getDateAsString(startOfToday())}
        lengthDays={1}
      />, {wrapper: wrap(withReactQueryClient())}
    )
    const input = getByRole('spinbutton', { name: /wordcount for/ })
    fireEvent.change(input, { target: { value: 100 } })
    fireEvent.blur(input)
    await waitFor(() => {
      expect(updateGoalProgress).toHaveBeenCalledWith({ id: 'goal-id', records: [100] })
    })
    expect(input).toHaveValue(100)
  })

  test('earned new award', async () => {
    vi.mocked(updateGoalProgress).mockResolvedValue({
      updatedGoal: buildGoal(),
      claimedAwards: [buildUserAward({ title: 'New Award', imageUrl: 'http://www.example.com/image' })],
    })
    const { getByRole, findByText } = render(
      <UpdateWordCount
        setRecords={vi.fn()}
        isCumulative={false}
        id={'goal-id'}
        records={[null]}
        startDate={getDateAsString(startOfToday())}
        lengthDays={1}
      />,
      { wrapper: wrap(withNewAwardModal(), withReactQueryClient()) },
    )
    const input = getByRole('spinbutton', { name: /wordcount for/ })
    fireEvent.change(input, { target: { value: 100 } })
    fireEvent.blur(input)

    expect(await findByText('New Award')).toBeInTheDocument()
  })

  test('error case', async () => {
    vi.mocked(updateGoalProgress).mockRejectedValue(null)
    const { getByRole } = render(
      <UpdateWordCount
        setRecords={vi.fn()}
        isCumulative={false}
        id={'goal-id'}
        records={[null]}
        startDate={getDateAsString(startOfToday())}
        lengthDays={1}
      />, {wrapper: wrap(withReactQueryClient())}
    )
    const input = getByRole('spinbutton', { name: /wordcount for/ })
    fireEvent.change(input, { target: { value: 100 } })
    fireEvent.blur(input)
    await waitFor(() => {
      expect(updateGoalProgress).toHaveBeenCalledWith({ id: 'goal-id', records: [100] })
    })
    expect(vi.mocked(toast)).toHaveBeenCalled()
  })
})
