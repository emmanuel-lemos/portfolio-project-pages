import { HeadingProps } from './Heading.types'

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
        align === 'center'
          ? 'heading-center'
          : '',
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