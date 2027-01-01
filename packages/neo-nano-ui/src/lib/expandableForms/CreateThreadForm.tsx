'use client'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useTopicContext } from '../context/TopicContext'
import { Column, Row } from '../layoutElements/flexLayouts'
import RichTextEditor from '../richText/RichTextEditor'
import { BasicButton } from '../buttons/BasicButton'
import { FloatingActionButton } from '../buttons/ExtendableIconButton'
import { faAdd } from '@fortawesome/free-solid-svg-icons'
import formClasses from '@/lib/expandableForms/form.module.css'
import styles from './expandableForm.module.css'
type Inputs = {
  title: string
  commentText: string
}

const CreateThreadForm = ({ onSubmit, onCancel }: { onSubmit: () => void; onCancel: () => void }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>()
  const [richText, setRichText] = useState('')
  const [plainText, setPlainText] = useState('')
  const [errorText, setErrorText] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { createThread } = useTopicContext()

  const _onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
    if (isLoading) return
    setIsLoading(true)
    if (!plainText.trim()) {
      setErrorText("Can't post an empty comment.")
      setIsLoading(false)
      return
    }
    const body = {
      ...data,
      commentRichText: richText,
      commentText: plainText,
    }
    createThread(body, () => {
      reset()
      onSubmit()
      setRichText('')
      setPlainText('')
    })
    setIsLoading(false)
  }

  return (
    <div className={styles.container} ref={(node) => node?.scrollIntoView?.({ behavior: 'smooth' })}>
      <form className={formClasses.form} onSubmit={handleSubmit(_onSubmit)}>
        <Column>
          <Row alignItems="center" justifyContent="left">
            <label htmlFor="title">Title:</label>
            <input id="title" placeholder="Thread Title" {...register('title', { required: true })} />
          </Row>

          {errors.title && (
            <span className={formClasses.error}>
              ^Please enter a title. This should be a short description of what you want to say.
            </span>
          )}
          <label>Comment:</label>
          <div className={styles.richTextEditor}>
            <RichTextEditor setValue={setRichText} value={richText} setPlainText={setPlainText} />
          </div>
          {errorText && <span className={formClasses.error}>^Please enter a comment to start the conversion.</span>}

          <Row>
            <BasicButton buttonProps={{ type: 'button', onClick: onCancel }}>Cancel</BasicButton>
            <BasicButton isLoading={isLoading} buttonProps={{ type: 'submit' }}>
              Post!
            </BasicButton>
          </Row>
        </Column>
      </form>
    </div>
  )
}

export const CreateThreadExtendableForm = ({ initiallyOpen = false }: { initiallyOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(initiallyOpen)

  return (
    <div>
      <FloatingActionButton visible={!isOpen} icon={faAdd} onClick={() => setIsOpen(true)} text="Create Thread" />
      {isOpen && <CreateThreadForm onSubmit={() => setIsOpen(false)} onCancel={() => setIsOpen(false)} />}
    </div>
  )
}
