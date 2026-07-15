import { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode

  size?: 'sm' | 'md' | 'lg' | 'xl'

  className?: string
}

const sizes = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
}

export default function Container({
  children,
  size = 'lg',
  className = '',
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto
        w-full
        px-6
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}