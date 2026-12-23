import { BookListItem } from '@/components/book/BookListItem'
import type { Book } from '@/types/book'

interface BookListProps {
  books: Book[]
  /** 찜하지 않은 책의 글자를 흐리게 하고 '찜 해제됨'을 붙인다. 찜한 책 화면에서 방금 해제한 책을 구분할 때 쓴다. */
  markUnliked?: boolean
}

export function BookList({ books, markUnliked = false }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} markUnliked={markUnliked} />
      ))}
    </ul>
  )
}
