import { CardProps } from './Card.types'

export default function Card({
  children,
  className = '',
}: CardProps) {
  return (
    <div
      className={[
        'card',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}