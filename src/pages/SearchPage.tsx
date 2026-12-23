import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { BookSearchBox } from '@/components/search/BookSearchBox'
import { BookSearchResult } from '@/components/search/BookSearchResult'
import { DetailSearch } from '@/components/search/DetailSearch'
import { SEARCH_TARGETS } from '@/constants/searchTargets'
import type { SearchTarget } from '@/types/book'
import { parsePage } from '@/utils/parsePage'

/** 카카오 API가 받는 가장 큰 페이지 */
const MAX_PAGE = 50

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query')?.trim() ?? ''
  const target = parseTarget(searchParams.get('target'))
  const page = Math.min(parsePage(searchParams.get('page')), MAX_PAGE)
  const [detailSearchCount, setDetailSearchCount] = useState(0)

  // 주소를 통째로 바꾸므로 이전 검색의 조건과 페이지가 함께 초기화된다.
  // 그래서 전체 검색과 상세 검색은 동시에 적용되지 않는다.
  const searchAll = (nextQuery: string) => setSearchParams({ query: nextQuery })
  const searchDetail = (nextTarget: SearchTarget, nextQuery: string) => {
    setSearchParams({ target: nextTarget, query: nextQuery })
    setDetailSearchCount((count) => count + 1)
  }

  const changePage = (nextPage: number) => {
    setSearchParams((params) => {
      params.set('page', String(nextPage))
      return params
    })
  }

  return (
    <>
      <h1 className="text-title2 text-black">도서 검색</h1>
      <div className="mt-6 flex items-center gap-4">
        <div className="max-w-120 flex-1">
          <BookSearchBox
            // 상세 검색을 할 때마다 새로 만들어, 입력만 하고 검색하지 않은 글자까지 지운다.
            key={detailSearchCount}
            keyword={target ? '' : query}
            onSearch={searchAll}
          />
        </div>
        <DetailSearch target={target} query={target ? query : ''} onSearch={searchDetail} />
      </div>
      <div className="mt-6">
        <BookSearchResult query={query} target={target} page={page} onPageChange={changePage} />
      </div>
    </>
  )
}

/** 주소의 target이 잘못된 값이면 전체 검색으로 처리한다. */
function parseTarget(value: string | null) {
  return SEARCH_TARGETS.find((option) => option.value === value)?.value
}
