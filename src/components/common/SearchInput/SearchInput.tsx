import type { FormEvent, ReactNode } from 'react'
import searchIcon from '@/assets/icons/search.svg'

interface SearchInputProps {
  /** 스크린 리더가 읽을 입력창 이름 */
  label: string
  value: string
  onChange: (value: string) => void
  /** Enter를 누르면 앞뒤 공백을 뺀 검색어로 호출한다. 빈 검색어는 무시한다. */
  onSearch: (keyword: string) => void
  placeholder?: string
  /** 입력창과 같은 상자 안에서 아래로 이어지는 내용. 예: 검색 기록, 자동완성 */
  children?: ReactNode
}

export function SearchInput({
  label,
  value,
  onChange,
  onSearch,
  placeholder,
  children,
}: SearchInputProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const keyword = value.trim()
    if (keyword) onSearch(keyword)
  }

  return (
    // 바깥 높이를 고정해, children으로 상자가 늘어나도 아래 내용을 밀어내지 않고 겹친다.
    <div className="relative h-12.5 w-full">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="absolute inset-x-0 top-0 z-10 overflow-hidden rounded-[25px] bg-light-gray outline-primary has-[input:focus]:outline-2"
      >
        <label className="flex h-12.5 items-center gap-2.75 px-2.5">
          <img src={searchIcon} alt="" className="size-7.5" />
          <input
            type="text"
            aria-label={label}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            enterKeyHint="search"
            className="min-w-0 flex-1 text-caption outline-none placeholder:text-text-subtitle"
          />
        </label>
        {children}
      </form>
    </div>
  )
}
