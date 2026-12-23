import { BookCover } from '@/components/book/BookCover'
import { UnlikedLabel } from '@/components/book/UnlikedLabel'
import { ButtonLink } from '@/components/common/Button/ButtonLink'
import type { Book } from '@/types/book'
import { formatPrice } from '@/utils/formatPrice'

export function BookListItemDetail({ book }: { book: Book }) {
  return (
    <div className="flex pt-6 pr-4 pb-10 pl-13.5">
      <BookCover book={book} size="large" />

      <div className="ml-8 min-w-0 flex-1 pt-5">
        <h2 className="text-title3">
          <span className="book-fade mr-4">{book.title}</span>
          <span className="book-fade mr-4 inline-block text-body2 text-text-secondary">
            {book.authors.join(', ')}
          </span>
          <UnlikedLabel />
        </h2>
        <h3 className="book-fade mt-4.5 text-body2-bold">책 소개</h3>
        <p className="book-fade mt-3.5 text-small leading-4">
          {book.contents || '등록된 책 소개가 없습니다.'}
        </p>
      </div>

      <div className="ml-12 flex w-60 shrink-0 flex-col justify-end gap-6.5">
        <dl className="book-fade grid grid-cols-[1fr_auto] items-center gap-2 text-right">
          <dt className="text-small text-text-subtitle">원가</dt>
          <dd className={`text-title3 ${book.salePrice ? 'font-normal line-through' : ''}`}>
            {formatPrice(book.price)}
          </dd>
          {book.salePrice && (
            <>
              <dt className="text-small text-text-subtitle">할인가</dt>
              <dd className="text-title3">{formatPrice(book.salePrice)}</dd>
            </>
          )}
        </dl>
        <ButtonLink
          href={book.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${book.title} 구매하기`}
          fullWidth
        >
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}
