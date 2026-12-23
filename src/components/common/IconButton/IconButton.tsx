import type { ComponentProps, ReactElement } from 'react'

const BASE =
  'inline-flex shrink-0 items-center justify-center transition-opacity not-disabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40'

/** 누르는 영역과 아이콘 크기를 함께 정한다. */
const SIZES = {
  md: 'size-10 *:size-6',
  sm: 'size-6 *:size-4',
}

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'className' | 'aria-label'> {
  /** 화면에 글자가 없으므로 스크린 리더가 읽을 이름이 반드시 필요하다. */
  label: string
  size?: keyof typeof SIZES
  /** 아이콘. svg와 img 모두 가능하다. */
  children: ReactElement
}

export function IconButton({
  label,
  size = 'md',
  type = 'button',
  children,
  ...props
}: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={`${BASE} ${SIZES[size]}`} {...props}>
      {children}
    </button>
  )
}
