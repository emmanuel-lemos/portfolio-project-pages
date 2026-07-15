export default function Orb({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      className="pointer-events-none absolute rounded-full"
      style={{
        width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(168,85,247,0.16), rgba(3,7,18,0.15) 70%, transparent 76%)',
        filter: 'blur(1px)',
        boxShadow: '0 0 80px rgba(168,85,247,0.1)',
        ...style,
      }}
    />
  )
}