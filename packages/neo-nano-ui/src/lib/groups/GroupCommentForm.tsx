import { useForm } from 'react-hook-form'

type Inputs = {
  commentText: string
}

export const GroupCommentForm = ({ onSubmit }: { onSubmit: (data: Inputs) => void }) => {
  const { register, handleSubmit } = useForm<Inputs>()

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="text" placeholder="commentText" {...register('commentText')} />
      <input type="submit" />
    </form>
  )
}
