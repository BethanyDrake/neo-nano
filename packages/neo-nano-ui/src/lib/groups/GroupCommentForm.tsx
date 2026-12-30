import { useForm } from 'react-hook-form'
import formClasses from '@/lib/expandableForms/form.module.css'
import { BasicButton } from '../buttons/BasicButton'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Row } from '../layoutElements/flexLayouts'

type Inputs = {
  commentText: string
}

export const GroupCommentForm = ({ onSubmit, isDisabled }: { isDisabled: boolean, onSubmit: (data: Inputs) => void }) => {
  const { register, handleSubmit } = useForm<Inputs>()

  return (
    <form className={formClasses.form} onSubmit={handleSubmit(onSubmit)}>
      <Row >
      <input disabled={isDisabled} style={{flexGrow: 1}}type="text" placeholder={isDisabled ? "Join group to comment" : "Hi, my name is..."} {...register('commentText')} />
      <BasicButton buttonProps={{ disabled: isDisabled, type:"submit", style:{minWidth: 'unset', padding: '.5em 1em'}}} >Post <FontAwesomeIcon icon={faArrowRight}/></BasicButton>
    </Row>
    </form>
  )
}
