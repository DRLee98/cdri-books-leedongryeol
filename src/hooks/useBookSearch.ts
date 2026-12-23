import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query'
import { ApiError, searchBooks } from '@/api/searchBooks'
import type { BookSearchParams } from '@/types/book'

function bookSearchOptions(params: BookSearchParams) {
  return queryOptions({
    queryKey: ['books', params] as const,
    queryFn: ({ signal }) => searchBooks(params, signal),
    // 잘못된 키나 잘못된 요청(4xx)은 다시 보내도 결과가 같으므로 바로 실패로 처리한다.
    retry: (failureCount, error) => {
      const isClientError = error instanceof ApiError && error.status < 500
      return !isClientError && failureCount < 1
    },
  })
}

export function useBookSearch(params: BookSearchParams) {
  return useQuery({
    ...bookSearchOptions(params),
    enabled: params.query !== '',
    // 페이지만 바뀌면 새 결과가 올 때까지 이전 목록을 유지한다. 검색 조건이 바뀌면 유지하지 않는다.
    placeholderData: (previousData, previousQuery) => {
      const previous = previousQuery?.queryKey[1]
      const isSameSearch = previous?.query === params.query && previous.target === params.target
      return isSameSearch ? previousData : undefined
    },
  })
}

/** 같은 검색 조건의 다른 페이지를 미리 불러오는 함수를 돌려준다. */
export function usePrefetchBookPage({ query, target }: Omit<BookSearchParams, 'page'>) {
  const queryClient = useQueryClient()
  return (page: number) => {
    queryClient.prefetchQuery(bookSearchOptions({ query, target, page }))
  }
}
