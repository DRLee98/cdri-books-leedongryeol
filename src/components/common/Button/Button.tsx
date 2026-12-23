import type { ComponentProps } from 'react'
import { type ButtonStyleProps, buttonStyles } from './buttonStyles'

type ButtonProps = Omit<ComponentProps<'button'>, 'className'> & ButtonStyleProps

export function Button({ variant, size, fullWidth, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, fullWidth })} {...props} />
}
