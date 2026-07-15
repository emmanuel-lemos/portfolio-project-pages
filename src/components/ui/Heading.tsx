import { ReactNode } from 'react'

interface HeadingProps {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode

  align?: 'left' | 'center'

  className?: string
}

export default function Heading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: HeadingProps) {
  return (
    <div
      className={[
        'heading',
        align === 'center' && 'heading-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && (
        <span className="heading-eyebrow">
          {eyebrow}
        </span>
      )}

      <h2 className="heading-title">
        {title}
      </h2>

      {description && (
        <p className="heading-description">
          {description}
        </p>
      )}
    </div>
  )
}