'use client'
import { Column, LeftRow } from '@/lib/layoutElements/flexLayouts'
import { Breadcrumbs } from '@/lib/Breadcrumbs'
import { FullWidthPage } from '@/lib/layoutElements/FullWidthPage'
import { useQuery } from '@tanstack/react-query'
import { searchComments } from '@/lib/serverFunctions/forum/search/searchComments'
import { ResultItem } from '@/lib/forum/search/ResultItem'
import { InfoTooltip } from '@/lib/InfoTooltip'
import { ForumSearchForm } from '@/lib/forum/ForumSearchForm'

export const SearchPage = ({ query }: { query: string }) => {
  const breadcrumbItems = [{ href: '/forum', text: 'Forum' }, { text: 'Search' }]

  const { data, isLoading, isError } = useQuery({
    queryKey: ['forum-search', query],
    queryFn: () => searchComments(query),
    enabled: !!query,
  })

  return (
    <FullWidthPage>
      <Column>
        <Breadcrumbs breadcrumbItems={breadcrumbItems} />
        <ForumSearchForm initialQuery={query} />
        {isLoading && <p>Searching...</p>}
        {isError && <p>Something went wrong. Please try searching again.</p>}
        {data && (
          <div>
            <LeftRow alignItems="center" gap="4px">
              <h2>Results </h2>{' '}
              <InfoTooltip size="xl">
                <p>Most recent comments are shown first.</p>
              </InfoTooltip>
            </LeftRow>
            {data.length === 0 && <p>No comments match “{query}”. Try fewer or different words.</p>}
            {data.map((result) => (
              <ResultItem key={result.id} {...result} />
            ))}
          </div>
        )}
      </Column>
    </FullWidthPage>
  )
}
