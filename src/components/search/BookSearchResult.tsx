import { useRef } from 'react'
import bookIcon from '@/assets/icons/book.webp'
import { BookList } from '@/components/book/BookList'
import { BookListSkeleton } from '@/components/book/BookListSkeleton'
import { Button } from '@/components/common/Button/Button'
import { EmptyState } from '@/components/common/EmptyState/EmptyState'
import { Pagination } from '@/components/common/Pagination/Pagination'
import { useBookSearch, usePrefetchBookPage } from '@/hooks/useBookSearch'
import type { BookSearchParams } from '@/types/book'

// query가 비어 있으면 검색 전 화면을 보여준다.
interface BookSearchResultProps extends BookSearchParams {
  onPageChange: (page: number) => void
}

export function BookSearchResult({ query, target, page, onPageChange }: BookSearchResultProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { data, isLoading, isError, isPlaceholderData, refetch } = useBookSearch({
    query,
    target,
    page,
  })
  const prefetchPage = usePrefetchBookPage({ query, target })

  const changePage = (nextPage: number) => {
    onPageChange(nextPage)
    sectionRef.current?.scrollIntoView()
  }

  if (isLoading) {
    return (
      <section aria-label="검색 결과" aria-busy>
        <p className="text-caption">도서 검색 결과</p>
        <div className="mt-9">
          <BookListSkeleton />
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section aria-label="검색 결과">
        <p className="text-caption">도서 검색 결과</p>
        <div className="mt-30">
          <EmptyState
            icon={<img src={bookIcon} alt="" />}
            message="검색 결과를 불러오지 못했습니다."
          >
            <Button size="sm" onClick={() => refetch()}>
              다시 시도
            </Button>
          </EmptyState>
        </div>
      </section>
    )
  }

  // 검색 전에도 결과가 없을 때와 같은 화면을 보여준다.
  const { books, totalCount, totalPages } = data ?? { books: [], totalCount: 0, totalPages: 0 }

  return (
    <section ref={sectionRef} aria-label="검색 결과">
      <p className="text-caption">
        도서 검색 결과
        <span className="ml-4">
          총 <span className="text-primary">{totalCount.toLocaleString('ko-KR')}</span>건
        </span>
      </p>

      {books.length === 0 ? (
        <div className="mt-30">
          <EmptyState icon={<img src={bookIcon} alt="" />} message="검색된 결과가 없습니다." />
        </div>
      ) : (
        <>
          <div className={`mt-9 transition-opacity ${isPlaceholderData ? 'opacity-50' : ''}`}>
            <BookList books={books} />
          </div>
          <div className="mt-10">
            <Pagination
              // 결과보다 큰 페이지를 요청하면 카카오 API는 마지막 페이지를 돌려준다.
              page={Math.min(page, totalPages)}
              totalPages={totalPages}
              onChange={changePage}
              onPrefetch={prefetchPage}
            />
          </div>
        </>
      )}
    </section>
  )
}
