import { useForm } from 'react-hook-form'
import { BasicButton } from '../buttons/BasicButton'
import formClasses from '@/lib/expandableForms/form.module.css'
import { Column, Row } from '../layoutElements/flexLayouts'
import { useModalContext } from './ModalContext'
import { useMutation } from '@tanstack/react-query'

type Inputs = {
  title: string,
  description: string
}


export const AddEditGroupForm = ({
  defaultValues,
  mode,
  onSave,
}: {
  mode: 'add' | 'edit'
  defaultValues: Inputs
  onSave: (details: Inputs) => Promise<void>
}) => {
  const { register, handleSubmit } = useForm<Inputs>({ defaultValues })
  const { closeModal } = useModalContext()

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: Inputs) => {
      await onSave(data)
      closeModal()
    },
  })

  return (
    <form className={formClasses.form} onSubmit={handleSubmit((data) => mutate(data))}>
      <Column>
        <h2>{mode === 'add' ? 'Create Group' : 'Edit Group'}</h2>
        <Row alignItems="center" justifyContent="start">
          <label htmlFor="title">Title:</label>
          <input id="title" placeholder="Title" {...register('title', { required: true })} />
        </Row>

        <label style={{ fontWeight: 'bold' }} htmlFor="description">
          Description:
        </label>
        <textarea style={{ height: '10em' }} id="description" {...register('description')} />

     
        <Row>
          <BasicButton buttonProps={{ type: 'button', onClick: closeModal }}>Cancel</BasicButton>{' '}
          <BasicButton isLoading={isPending} buttonProps={{ type: 'submit' }}>
            Save
          </BasicButton>
        </Row>
      </Column>
    </form>
  )
}
