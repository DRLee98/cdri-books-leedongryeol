import heartFillIcon from '@/assets/icons/heart-fill.svg'
import heartLineIcon from '@/assets/icons/heart-line.svg'
import { IconButton } from '@/components/common/IconButton/IconButton'
import { useFavoriteStore, useIsFavorite } from '@/stores/useFavoriteStore'
import type { Book } from '@/types/book'

interface LikeButtonProps {
  book: Book
  size: 'sm' | 'md'
}

export function LikeButton({ book, size }: LikeButtonProps) {
  const isFavorite = useIsFavorite(book.id)
  const toggle = useFavoriteStore((state) => state.toggle)

  return (
    <IconButton
      label={`${book.title} 찜하기`}
      size={size}
      aria-pressed={isFavorite}
      onClick={() => toggle(book)}
    >
      <img src={isFavorite ? heartFillIcon : heartLineIcon} alt="" />
    </IconButton>
  )
}
