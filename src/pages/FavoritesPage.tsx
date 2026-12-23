import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import bookIcon from '@/assets/icons/book.webp'
import { BookList } from '@/components/book/BookList'
import { EmptyState } from '@/components/common/EmptyState/EmptyState'
import { Pagination } from '@/components/common/Pagination/Pagination'
import { useFavoriteStore } from '@/stores/useFavoriteStore'
import { parsePage } from '@/utils/parsePage'

const PAGE_SIZE = 10

export function FavoritesPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const favorites = useFavoriteStore((state) => state.favorites)
  // 들어올 때의 목록을 보여준다. 찜을 해제해도 나갈 때까지 남아 있어 바로 다시 찜할 수 있다.
  const [initialFavorites] = useState(favorites)

  const totalPages = Math.ceil(initialFavorites.length / PAGE_SIZE)
  const page = Math.min(parsePage(searchParams.get('page')), Math.max(totalPages, 1))
  const books = initialFavorites.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const changePage = (nextPage: number) => {
    setSearchParams({ page: String(nextPage) })
    sectionRef.current?.scrollIntoView()
  }

  return (
    <>
      <h1 className="text-title2 text-black">내가 찜한 책</h1>

      <section ref={sectionRef} aria-label="찜한 책 목록" className="mt-2.5">
        <p className="text-caption">
          찜한 책
          <span className="ml-4">
            총 <span className="text-primary">{favorites.length.toLocaleString('ko-KR')}</span>건
          </span>
        </p>

        {books.length === 0 ? (
          <div className="mt-30">
            <EmptyState icon={<img src={bookIcon} alt="" />} message="찜한 책이 없습니다." />
          </div>
        ) : (
          <>
            <div className="mt-9">
              <BookList books={books} markUnliked />
            </div>
            <div className="mt-10">
              <Pagination page={page} totalPages={totalPages} onChange={changePage} />
            </div>
          </>
        )}
      </section>
    </>
  )
}
