export default function Glow({ cx = '50%', cy = '50%', opacity = 0.12, size = '70% 50%' }: {
  cx?: string; cy?: string; opacity?: number; size?: string
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(ellipse ${size} at ${cx} ${cy}, rgba(168,85,247,${opacity}), transparent)`,
      }}
    />
  )
}
