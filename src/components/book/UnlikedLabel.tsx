/** 찜한 책 화면에서 방금 해제한 책에만 보이는 표시. BookListItem의 data-unliked를 따른다. */
export function UnlikedLabel() {
  return (
    <span className="hidden shrink-0 rounded bg-light-gray px-2 py-0.5 text-body2 text-text-secondary group-data-unliked/book:inline-block">
      찜 해제됨
    </span>
  )
}
