import { GridBgProps } from './GridBg.types'

export default function GridBg({
  className = '',
}: GridBgProps) {
  return (
    <div
      className={[
        'grid-bg',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}