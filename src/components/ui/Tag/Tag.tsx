import { TagProps } from './Tag.types'

export default function Tag({
  children,
  className = '',
}: TagProps) {
  return (
    <span
      className={[
        'tag',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <span className="tag-dot" />

      {children}

    </span>
  )
}