import type { Book, BookSearchParams, BookSearchResult } from '@/types/book'

const API_URL = 'https://dapi.kakao.com/v3/search/book'
const PAGE_SIZE = 10
/** 카카오 API가 허용하는 page의 최댓값 */
const MAX_PAGE = 50

interface KakaoBook {
  isbn: string
  title: string
  authors: string[]
  publisher: string
  contents: string
  thumbnail: string
  url: string
  price: number
  sale_price: number
}

interface KakaoBookResponse {
  meta: { total_count: number; pageable_count: number }
  documents: KakaoBook[]
}

export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`책 검색 요청에 실패했습니다. (${status})`)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function searchBooks(
  { query, target, page }: BookSearchParams,
  signal?: AbortSignal,
): Promise<BookSearchResult> {
  const params = new URLSearchParams({ query, page: String(page), size: String(PAGE_SIZE) })
  if (target) params.set('target', target)

  const response = await fetch(`${API_URL}?${params}`, {
    headers: { Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}` },
    signal,
  })
  if (!response.ok) throw new ApiError(response.status)

  const { meta, documents }: KakaoBookResponse = await response.json()
  return {
    books: documents.map(toBook),
    totalCount: meta.total_count,
    totalPages: Math.min(Math.ceil(meta.pageable_count / PAGE_SIZE), MAX_PAGE),
  }
}

function toBook({ isbn, sale_price, ...book }: KakaoBook): Book {
  // 할인이 없으면 sale_price가 -1이거나 정가와 같다.
  const isDiscounted = sale_price > 0 && sale_price < book.price
  return {
    id: isbn.trim() || book.url,
    title: decodeHtml(book.title),
    authors: book.authors,
    publisher: book.publisher,
    contents: decodeHtml(book.contents),
    thumbnail: book.thumbnail,
    url: book.url,
    price: book.price,
    salePrice: isDiscounted ? sale_price : null,
  }
}

/** 응답에 섞여 있는 &lt; 같은 HTML 문자를 원래 글자로 바꾼다. */
function decodeHtml(text: string) {
  return new DOMParser().parseFromString(text, 'text/html').documentElement.textContent ?? ''
}
