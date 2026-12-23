import type { ComponentProps } from 'react'
import { type ButtonStyleProps, buttonStyles } from './buttonStyles'

type ButtonLinkProps = Omit<ComponentProps<'a'>, 'className'> & ButtonStyleProps

/** 버튼 모양의 링크. 외부 페이지로 이동할 때 사용한다. */
export function ButtonLink({ variant, size, fullWidth, ...props }: ButtonLinkProps) {
  return <a className={buttonStyles({ variant, size, fullWidth })} {...props} />
}
