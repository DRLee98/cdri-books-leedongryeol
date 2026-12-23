import { type FormEvent, useState } from 'react'
import { Button } from '@/components/common/Button/Button'
import { Popover } from '@/components/common/Popover/Popover'
import { Select } from '@/components/common/Select/Select'
import { SEARCH_TARGETS } from '@/constants/searchTargets'
import type { SearchTarget } from '@/types/book'

interface DetailSearchProps {
  /** 지금 검색된 조건. 상세 검색 중이 아니면 undefined */
  target?: SearchTarget
  /** 지금 상세 검색된 검색어 */
  query: string
  onSearch: (target: SearchTarget, query: string) => void
}

export function DetailSearch({ target, query, onSearch }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <Popover
      label="상세 검색"
      isOpen={isOpen}
      onClose={close}
      trigger={
        <Button
          variant="outline"
          size="sm"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          상세검색
        </Button>
      }
    >
      <DetailSearchForm
        initialTarget={target}
        initialQuery={query}
        onSubmit={(nextTarget, nextQuery) => {
          close()
          onSearch(nextTarget, nextQuery)
        }}
      />
    </Popover>
  )
}

interface DetailSearchFormProps {
  initialTarget?: SearchTarget
  initialQuery: string
  onSubmit: (target: SearchTarget, query: string) => void
}

// 팝업이 열릴 때마다 새로 만들어지므로, 입력값은 항상 지금 검색된 조건에서 시작한다.
function DetailSearchForm({ initialTarget = 'title', initialQuery, onSubmit }: DetailSearchFormProps) {
  const [target, setTarget] = useState(initialTarget)
  const [query, setQuery] = useState(initialQuery)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmedQuery = query.trim()
    if (trimmedQuery) onSubmit(target, trimmedQuery)
  }

  return (
    <form onSubmit={handleSubmit} className="w-78">
      <div className="flex gap-1">
        <div className="w-25">
          <Select label="검색 조건" options={SEARCH_TARGETS} value={target} onChange={setTarget} />
        </div>
        <input
          type="text"
          aria-label="상세 검색어"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="검색어 입력"
          autoComplete="off"
          enterKeyHint="search"
          className="h-8 w-52 border-b border-primary px-2.5 text-body2 outline-none placeholder:text-text-subtitle focus:shadow-[0_1px_0_var(--color-primary)]"
        />
      </div>
      <div className="mt-4">
        <Button type="submit" size="sm" fullWidth>
          검색하기
        </Button>
      </div>
    </form>
  )
}
