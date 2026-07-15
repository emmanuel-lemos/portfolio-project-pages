import { OrbProps } from './Orb.types'

export default function Orb({
  style,
  className = '',
}: OrbProps) {
  return (
    <div
      className={[
        'orb',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    />
  )
}