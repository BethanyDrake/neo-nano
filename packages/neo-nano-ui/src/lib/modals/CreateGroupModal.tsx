'use client'
import { faAdd } from '@fortawesome/free-solid-svg-icons'
import { ExtendableIconButton } from '../buttons/ExtendableIconButton'
import { useModalContext } from './ModalContext'
import { Modal } from './Modal'
import { AddEditGroupForm } from './AddEditGroupForm'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createGroup } from '../serverFunctions/groups/groupOperations'
import { getGroupSummariesQuery, getMyGroupsQuery } from '../groups/groupQueries'

export const ADD_GOAL_MODAL = 'ADD_GOAL_MODAL'
export const CREATE_GOAL_ACTION = 'createGoal'

type Inputs = {
  title: string
  description: string
}

export const CreateGroupModal = () => {
  const { setOpenModal } = useModalContext()
  const queryClient = useQueryClient()
  const { mutateAsync: createGroupMutation } = useMutation({
    mutationFn: async (data: Inputs) => {
      await createGroup(data)
      queryClient.invalidateQueries(getGroupSummariesQuery())
      queryClient.invalidateQueries(getMyGroupsQuery())
    },
  })

  return (
    <>
      <ExtendableIconButton onClick={() => setOpenModal(ADD_GOAL_MODAL)} text="create group" icon={faAdd} />
      <Modal modalId={ADD_GOAL_MODAL}>
        <AddEditGroupForm mode="add" defaultValues={{ title: '', description: '' }} onSave={createGroupMutation} />
      </Modal>
    </>
  )
}
