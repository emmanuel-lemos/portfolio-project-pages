export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px w-6" style={{ background: 'rgba(168,85,247,0.5)' }} />
      <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(168,85,247,0.6)' }}>
        {children}
      </span>
    </div>
  )
}