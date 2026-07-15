import { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: ButtonVariant
  className?: string
}

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const classes =
    variant === 'primary'
      ? 'btn btn-primary'
      : 'btn btn-secondary'

  if (href) {
    return (
      <a
        href={href}
        className={`${classes} ${className}`}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      className={`${classes} ${className}`}
    >
      {children}
    </button>
  )
}