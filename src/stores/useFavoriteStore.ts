import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Book } from '@/types/book'

interface FavoriteStore {
  /** 최근에 찜한 순서. 찜한 순간의 책 정보를 그대로 저장한다. */
  favorites: Book[]
  /** 찜하지 않은 책이면 찜하고, 이미 찜한 책이면 해제한다. */
  toggle: (book: Book) => void
}

/** 찜한 책 목록. localStorage에 저장되어 브라우저를 다시 열어도 유지된다. */
export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set) => ({
      favorites: [],
      toggle: (book) =>
        set(({ favorites }) => ({
          favorites: hasBook(favorites, book.id)
            ? favorites.filter((favorite) => favorite.id !== book.id)
            : [book, ...favorites],
        })),
    }),
    {
      name: 'cdri-books:favorites',
      // 저장된 값의 형태가 잘못되었으면 무시하고 빈 목록으로 시작한다.
      merge: (saved, current) => {
        const favorites = (saved as Partial<FavoriteStore> | undefined)?.favorites
        return Array.isArray(favorites) ? { ...current, favorites } : current
      },
    },
  ),
)

/** 이 책의 찜 여부만 구독한다. 다른 책을 찜해도 다시 그려지지 않는다. */
export function useIsFavorite(bookId: string) {
  return useFavoriteStore((state) => hasBook(state.favorites, bookId))
}

function hasBook(books: Book[], bookId: string) {
  return books.some((book) => book.id === bookId)
}
