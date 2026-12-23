import { useState } from 'react'
import chevronIcon from '@/assets/icons/chevron-down.svg'
import { BookCover } from '@/components/book/BookCover'
import { BookListItemDetail } from '@/components/book/BookListItemDetail'
import { UnlikedLabel } from '@/components/book/UnlikedLabel'
import { Button } from '@/components/common/Button/Button'
import { ButtonLink } from '@/components/common/Button/ButtonLink'
import { useIsFavorite } from '@/stores/useFavoriteStore'
import type { Book } from '@/types/book'
import { formatPrice } from '@/utils/formatPrice'

interface BookListItemProps {
  book: Book
  markUnliked: boolean
}

export function BookListItem({ book, markUnliked }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isFavorite = useIsFavorite(book.id)

  return (
    <li
      data-unliked={(markUnliked && !isFavorite) || undefined}
      className="group/book relative border-b border-gray"
    >
      {isOpen ? <BookListItemDetail book={book} /> : <BookSummary book={book} />}

      {/* 펼치기 전후로 위치가 같으므로 버튼 하나를 그대로 두어 키보드 포커스를 유지한다. */}
      <div className="absolute top-6.5 right-4">
        <Button
          variant="secondary"
          aria-expanded={isOpen}
          aria-label={`${book.title} 상세보기`}
          onClick={() => setIsOpen(!isOpen)}
        >
          상세보기
          <img
            src={chevronIcon}
            alt=""
            className={`-mx-1 size-6 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </Button>
      </div>
    </li>
  )
}

function BookSummary({ book }: { book: Book }) {
  return (
    // 오른쪽 여백 139px은 상세보기 버튼 자리(오른쪽 16 + 버튼 115 + 간격 8)다.
    <div className="flex h-24.75 items-center pr-34.75 pl-12">
      <BookCover book={book} size="small" />
      <div className="ml-12 flex min-w-0 flex-1 items-baseline gap-4">
        <h2 className="book-fade truncate text-title3">{book.title}</h2>
        <p className="book-fade max-w-40 shrink-0 truncate text-body2 text-text-secondary">
          {book.authors.join(', ')}
        </p>
        <UnlikedLabel />
      </div>
      <p className="book-fade mr-14 ml-6 shrink-0 text-title3">{formatPrice(book.salePrice ?? book.price)}</p>
      <ButtonLink
        href={book.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${book.title} 구매하기`}
      >
        구매하기
      </ButtonLink>
    </div>
  )
}
