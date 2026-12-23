import { LikeButton } from '@/components/book/LikeButton'
import type { Book } from '@/types/book'

interface BookCoverProps {
  book: Book
  size: 'small' | 'large'
}

const SIZES = {
  small: 'h-17 w-12',
  large: 'h-70 w-52.5',
}

/** 찜하기 버튼이 있는 책 표지. 제목이 항상 옆에 있으므로 스크린 리더는 이미지를 읽지 않는다. */
export function BookCover({ book, size }: BookCoverProps) {
  const isLarge = size === 'large'
  // 기본 표지는 120x174라 크게 보면 흐리다. 주소의 크기 부분만 바꿔 더 큰 이미지를 받는다.
  const src = isLarge ? book.thumbnail.replace('/R120x174', '/R420x0') : book.thumbnail

  return (
    // 표지가 없으면 회색 칸만 보인다.
    <div className={`relative shrink-0 bg-light-gray ${SIZES[size]}`}>
      {src && <img src={src} alt="" loading="lazy" className="size-full object-cover" />}
      {/* 작은 표지에서는 누르는 영역이 하트보다 4px씩 넓어서, 그만큼 밖으로 빼야 하트가 모서리에 맞는다. */}
      <div className={`absolute flex ${isLarge ? 'top-0 right-0' : '-top-1 -right-1'}`}>
        <LikeButton book={book} size={isLarge ? 'md' : 'sm'} />
      </div>
    </div>
  )
}
