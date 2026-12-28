import { fireEvent, render, waitFor } from '@testing-library/react'
import { wrap } from 'souvlaki'
import { withReactQueryClient } from '@/tests/utils/withReactQueryClient'
import { AddEditGroupForm } from './AddEditGroupForm'

const closeModal = vi.hoisted(() => vi.fn())

vi.mock('./ModalContext', () => ({
  useModalContext: () => ({ closeModal }),
}))

describe('AddEditGroupForm', () => {
  it('creates a group', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    const { getByRole, getByText } = render(
      <AddEditGroupForm
        mode="add"
        defaultValues={{ title: '', description: '' }}
        onSave={onSave}
      />,
      { wrapper: wrap(withReactQueryClient()) },
    )

    expect(getByText('Create Group')).toBeInTheDocument()
    fireEvent.change(getByRole('textbox', { name: 'Title:' }), {
      target: { value: 'Writing Friends' },
    })
    fireEvent.change(getByRole('textbox', { name: 'Description:' }), {
      target: { value: 'A group for daily writing.' },
    })
    fireEvent.click(getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        title: 'Writing Friends',
        description: 'A group for daily writing.',
      })
    })
    expect(closeModal).toHaveBeenCalled()
  })

  it('updates a group', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    const { getByRole, getByText } = render(
      <AddEditGroupForm
        mode="edit"
        defaultValues={{ title: 'Old Name', description: 'Old description' }}
        onSave={onSave}
      />,
      { wrapper: wrap(withReactQueryClient()) },
    )

    expect(getByText('Edit Group')).toBeInTheDocument()
    expect(getByRole('textbox', { name: 'Title:' })).toHaveValue('Old Name')
    expect(getByRole('textbox', { name: 'Description:' })).toHaveValue('Old description')

    fireEvent.change(getByRole('textbox', { name: 'Title:' }), {
      target: { value: 'New Name' },
    })
    fireEvent.click(getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        title: 'New Name',
        description: 'Old description',
      })
    })
  })

  test('cancel closes the modal without saving', () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    const { getByRole } = render(
      <AddEditGroupForm
        mode="add"
        defaultValues={{ title: '', description: '' }}
        onSave={onSave}
      />,
      { wrapper: wrap(withReactQueryClient()) },
    )

    fireEvent.click(getByRole('button', { name: 'Cancel' }))

    expect(closeModal).toHaveBeenCalled()
    expect(onSave).not.toHaveBeenCalled()
  })
})