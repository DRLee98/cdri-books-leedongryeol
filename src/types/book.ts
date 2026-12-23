export interface Book {
  id: string
  title: string
  authors: string[]
  publisher: string
  contents: string
  thumbnail: string
  /** Daum 책 상세 페이지 */
  url: string
  price: number
  /** 할인이 없으면 null */
  salePrice: number | null
}

/** 상세 검색 조건: 제목, 저자명, 출판사 */
export type SearchTarget = 'title' | 'person' | 'publisher'

export interface BookSearchParams {
  query: string
  /** 전체 검색이면 생략한다. */
  target?: SearchTarget
  /** 1부터 시작한다. */
  page: number
}

export interface BookSearchResult {
  books: Book[]
  totalCount: number
  totalPages: number
}
