export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs tracking-widest uppercase"
      style={{
        background: 'rgba(168,85,247,0.08)',
        border: '1px solid rgba(168,85,247,0.2)',
        color: 'rgba(168,85,247,0.85)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <span className="size-1.5 rounded-full inline-block" style={{ background: '#a855f7', boxShadow: '0 0 6px rgba(168,85,247,0.7)' }} />
      {children}
    </span>
  )
}