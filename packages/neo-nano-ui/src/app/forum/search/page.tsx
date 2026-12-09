'use client'
import { Column, LeftRow } from '@/lib/layoutElements/flexLayouts'
import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import formStyles from '@/lib/expandableForms/form.module.css'
import { BasicButton } from '@/lib/buttons/BasicButton'
import { useMutation } from '@tanstack/react-query'
import { searchComments } from '@/lib/serverFunctions/forum/search/searchComments'
import { useForm } from 'react-hook-form'
import { ResultItem } from '@/lib/forum/search/ResultItem'
import { InfoTooltip } from '@/lib/InfoTooltip'

export default function Page() {
  const breadcrumbItems = [{ href: '/forum', text: 'Forum' }, { text: 'Search' }]

  const {
    mutate: onSearch,
    data,
    isPending,
  } = useMutation({
    mutationFn: (query: string) => {
      return searchComments(query)
    },
  })

  const { register, handleSubmit } = useForm<{ query: string }>()

  return (
    <FullWidthPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        <form className={formStyles.form} onSubmit={handleSubmit((data) => onSearch(data.query))}>
          <Column>
            <LeftRow style={{ alignItems: 'center', minWidth: '50%' }}>
              <label htmlFor='query'>Search:</label>
              <input id="query" {...register('query')} style={{ flexGrow: 1 }}></input>
            </LeftRow>
            <BasicButton isLoading={isPending} buttonProps={{ role: 'submit' }}>
              Go{' '}
            </BasicButton>
          </Column>
        </form>
        {data && (
          <div>
            <LeftRow alignItems='center' gap='4px'><h2>Results </h2> <InfoTooltip size="xl"><p>Most recent comments are shown first.</p></InfoTooltip></LeftRow>
            {data.length === 0 && '(none)'}
            {data.map((result) => (
              <ResultItem key={result.id} {...result} />
            ))}
          </div>
        )}
      </Column>
    </FullWidthPage>
  )
}
