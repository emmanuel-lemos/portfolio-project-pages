export default function GridBg2() {
  return (
    <>
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: `
            linear-gradient(rgba(157,78,221,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(157,78,221,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Top vignette glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40vh',
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 70% 100% at 50% 0%, rgba(124,58,237,0.18) 0%, transparent 100%)',
        }}
      />

      {/* Scanlines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)',
          animation: 'scanlines 8s linear infinite',
          opacity: 0.6,
        }}
      />
    </>
  )
}