const BASE =
  'inline-flex items-center justify-center gap-1 rounded-lg whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-40'

/** 색상만 정한다. */
const VARIANTS = {
  primary: 'bg-primary text-white not-disabled:hover:bg-primary/90',
  secondary: 'bg-light-gray text-text-secondary not-disabled:hover:bg-gray',
  outline: 'border border-text-subtitle text-text-subtitle not-disabled:hover:bg-light-gray',
}

/** 크기만 정한다. 같은 size면 variant와 관계없이 규격이 같다. */
const SIZES = {
  lg: 'h-12 min-w-28.75 px-4 text-caption',
  sm: 'h-9 px-2.5 text-body2',
}

export interface ButtonStyleProps {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
  /** 부모 너비를 꽉 채운다. */
  fullWidth?: boolean
}

export function buttonStyles({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
}: ButtonStyleProps) {
  return [BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full'].filter(Boolean).join(' ')
}
