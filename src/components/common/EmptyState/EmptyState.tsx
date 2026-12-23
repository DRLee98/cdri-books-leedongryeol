import type { ReactElement, ReactNode } from 'react'

interface EmptyStateProps {
  /** 장식용 그림. svg와 img 모두 가능하며 크기는 80px로 맞춘다. */
  icon: ReactElement
  message: string
  /** 문구 아래에 둘 내용. 예: 다시 시도 버튼 */
  children?: ReactNode
}

/** 보여줄 데이터가 없거나 불러오지 못했을 때의 안내 */
export function EmptyState({ icon, message, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-5">
      <div aria-hidden className="*:size-20">
        {icon}
      </div>
      <p className="text-center text-caption text-text-secondary">{message}</p>
      {children}
    </div>
  )
}
