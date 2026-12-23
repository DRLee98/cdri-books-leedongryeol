import chevronIcon from '@/assets/icons/chevron-down.svg'
import { IconButton } from '@/components/common/IconButton/IconButton'
import { ELLIPSIS, getPageItems } from './getPageItems'

interface PaginationProps {
  /** 현재 페이지. 1부터 시작한다. */
  page: number
  totalPages: number
  onChange: (page: number) => void
  /** 번호나 화살표에 마우스나 키보드 포커스가 올라갔을 때, 이동할 페이지 번호로 호출한다. */
  onPrefetch?: (page: number) => void
}

export function Pagination({ page, totalPages, onChange, onPrefetch }: PaginationProps) {
  if (totalPages <= 1) return null

  const prefetch = (targetPage: number) => {
    if (targetPage >= 1 && targetPage <= totalPages) onPrefetch?.(targetPage)
  }

  const getPageProps = (targetPage: number) => ({
    onClick: () => onChange(targetPage),
    onMouseEnter: () => prefetch(targetPage),
    onFocus: () => prefetch(targetPage),
  })

  const getArrowProps = (step: 1 | -1) => ({
    ...getPageProps(page + step),
    onClick: () => {
      onChange(page + step)
      // 마우스가 화살표 위에 그대로 있으면 onMouseEnter가 다시 불리지 않으므로, 이어서 누를 페이지를 요청한다.
      prefetch(page + step * 2)
    },
  })

  return (
    <nav aria-label="페이지 이동" className="flex justify-center gap-1">
      <IconButton label="이전 페이지" disabled={page <= 1} {...getArrowProps(-1)}>
        <img src={chevronIcon} alt="" className="rotate-90" />
      </IconButton>

      <ul className="flex gap-1">
        {getPageItems(page, totalPages).map((item, index) => (
          <li key={item === ELLIPSIS ? `ellipsis-${index}` : item}>
            {item === ELLIPSIS ? (
              <span className="flex size-10 items-center justify-center text-caption text-text-subtitle">
                {ELLIPSIS}
              </span>
            ) : (
              <button
                type="button"
                aria-label={`${item}페이지`}
                aria-current={item === page ? 'page' : undefined}
                {...getPageProps(item)}
                className="size-10 rounded-lg text-caption text-text-secondary transition-colors hover:bg-light-gray aria-[current=page]:bg-primary aria-[current=page]:text-white"
              >
                {item}
              </button>
            )}
          </li>
        ))}
      </ul>

      <IconButton label="다음 페이지" disabled={page >= totalPages} {...getArrowProps(1)}>
        <img src={chevronIcon} alt="" className="-rotate-90" />
      </IconButton>
    </nav>
  )
}
