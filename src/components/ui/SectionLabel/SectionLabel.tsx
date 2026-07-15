import { SectionLabelProps } from './SectionLabel.types'

export default function SectionLabel({
  children,
  className = '',
}: SectionLabelProps) {
  return (
    <div
      className={[
        'section-label',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <span className="section-label-line" />


      <span className="section-label-text">
        {children}
      </span>

    </div>
  )
}