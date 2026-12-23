import { type FocusEvent, type KeyboardEvent, type SyntheticEvent, useRef, useState } from 'react'
import closeIcon from '@/assets/icons/close.svg'
import { IconButton } from '@/components/common/IconButton/IconButton'
import { SearchInput } from '@/components/common/SearchInput/SearchInput'
import { useSearchHistory } from '@/hooks/useSearchHistory'

interface BookSearchBoxProps {
  /** 지금 검색된 단어. 주소가 바뀌면 입력창도 이 값으로 바뀐다. */
  keyword: string
  onSearch: (keyword: string) => void
}

export function BookSearchBox({ keyword, onSearch }: BookSearchBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { history, add, remove } = useSearchHistory()
  const [isOpen, setIsOpen] = useState(false)
  const [value, setValue] = useState(keyword)

  // 뒤로 가기 등으로 검색된 단어가 바뀌면 입력창을 맞춘다.
  const [prevKeyword, setPrevKeyword] = useState(keyword)
  if (keyword !== prevKeyword) {
    setPrevKeyword(keyword)
    setValue(keyword)
  }

  const focusInput = () => containerRef.current?.querySelector('input')?.focus()

  const search = (nextKeyword: string) => {
    focusInput()
    setValue(nextKeyword)
    setIsOpen(false)
    add(nextKeyword)
    onSearch(nextKeyword)
  }

  const removeHistory = (item: string) => {
    remove(item)
    // 누른 버튼이 사라지므로 포커스를 입력창으로 옮겨 목록을 열어둔다.
    focusInput()
  }

  const openFromInput = (event: SyntheticEvent) => {
    if (event.target instanceof HTMLInputElement) setIsOpen(true)
  }

  const closeOnLeave = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !isOpen) return
    focusInput()
    setIsOpen(false)
  }

  return (
    <div
      ref={containerRef}
      onFocus={openFromInput}
      onClick={openFromInput}
      onBlur={closeOnLeave}
      onKeyDown={closeOnEscape}
    >
      <SearchInput
        label="도서 검색"
        placeholder="검색어를 입력하세요"
        value={value}
        onChange={(nextValue) => {
          setValue(nextValue)
          setIsOpen(true)
        }}
        onSearch={search}
      >
        {isOpen && history.length > 0 && (
          <ul
            aria-label="검색 기록"
            className="pt-2 pb-4"
            // 누르는 순간 입력창이 포커스를 잃어 목록이 먼저 닫히는 것을 막는다.
            onMouseDown={(event) => event.preventDefault()}
          >
            {history.map((item) => (
              <li key={item} className="flex items-center pr-1.5">
                <button
                  type="button"
                  onClick={() => search(item)}
                  className="h-10 min-w-0 flex-1 truncate pl-12.75 text-left text-caption text-text-subtitle -outline-offset-2 hover:text-text-primary"
                >
                  {item}
                </button>
                <IconButton label={`${item} 검색 기록 삭제`} onClick={() => removeHistory(item)}>
                  <img src={closeIcon} alt="" />
                </IconButton>
              </li>
            ))}
          </ul>
        )}
      </SearchInput>
    </div>
  )
}
