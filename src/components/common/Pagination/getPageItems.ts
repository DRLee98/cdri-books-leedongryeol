export const ELLIPSIS = '…'

type PageItem = number | typeof ELLIPSIS

/** 페이지를 넘겨도 너비가 변하지 않도록 항상 같은 칸 수를 유지한다. */
const MAX_ITEMS = 7
/** 처음이나 끝에 가까울 때 이어서 보여줄 번호 수. 나머지 두 칸은 …와 반대쪽 끝 번호다. */
const EDGE_COUNT = MAX_ITEMS - 2

/** 화면에 보여줄 번호 목록. 예: (12, 50) → [1, …, 11, 12, 13, …, 50] */
export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= MAX_ITEMS) return range(1, totalPages)

  if (page < EDGE_COUNT) {
    return [...range(1, EDGE_COUNT), ELLIPSIS, totalPages]
  }
  if (page > totalPages - EDGE_COUNT + 1) {
    return [1, ELLIPSIS, ...range(totalPages - EDGE_COUNT + 1, totalPages)]
  }
  return [1, ELLIPSIS, page - 1, page, page + 1, ELLIPSIS, totalPages]
}

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}
