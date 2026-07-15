import { ButtonProps } from './Button.types'

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
}: ButtonProps) {

  const variantClass =
    variant === 'primary'
      ? 'btn-primary'
      : 'btn-secondary'


  const classes = [
    'btn',
    variantClass,
    className,
  ]
    .filter(Boolean)
    .join(' ')


  if (href) {
    return (
      <a
        href={href}
        className={classes}
      >
        {children}
      </a>
    )
  }


  return (
    <button
      className={classes}
    >
      {children}
    </button>
  )
}