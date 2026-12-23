import type { SearchTarget } from '@/types/book'

/** 상세 검색에서 고를 수 있는 조건 */
export const SEARCH_TARGETS: readonly { label: string; value: SearchTarget }[] = [
  { label: '제목', value: 'title' },
  { label: '저자명', value: 'person' },
  { label: '출판사', value: 'publisher' },
]
