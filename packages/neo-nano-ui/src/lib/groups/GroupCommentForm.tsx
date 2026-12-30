import { useForm } from 'react-hook-form'
import formClasses from '@/lib/expandableForms/form.module.css'
import { BasicButton } from '../buttons/BasicButton'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Row } from '../layoutElements/flexLayouts'

type Inputs = {
  commentText: string
}

export const GroupCommentForm = ({ onSubmit }: { onSubmit: (data: Inputs) => void }) => {
  const { register, handleSubmit } = useForm<Inputs>()

  return (
    <form className={formClasses.form} onSubmit={handleSubmit(onSubmit)}>
      <Row >
      <input style={{flexGrow: 1}}type="text" placeholder="commentText" {...register('commentText')} />
      <BasicButton buttonProps={{type:"submit", style:{minWidth: 'unset', padding: '.5em 1em'}}} >Post <FontAwesomeIcon icon={faArrowRight}/></BasicButton>
    </Row>
    </form>
  )
}
