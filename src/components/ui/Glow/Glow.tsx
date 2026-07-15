import { GlowProps } from './Glow.types'

export default function Glow({
  cx = '50%',
  cy = '50%',
  opacity = 0.12,
  size = '70% 50%',
  className = '',
}: GlowProps) {
  return (
    <div
      className={[
        'glow',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        background: `
          radial-gradient(
            ellipse ${size}
            at ${cx} ${cy},
            rgb(var(--accent) / ${opacity}),
            transparent
          )
        `,
      }}
    />
  )
}