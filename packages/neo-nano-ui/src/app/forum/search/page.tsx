import { SearchPage } from './SearchPage'

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams
  return <SearchPage query={(Array.isArray(q) ? q[0] : q)?.trim() ?? ''} />
}
