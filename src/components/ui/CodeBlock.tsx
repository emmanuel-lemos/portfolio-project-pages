export default function CodeBlock({ code, lang = 'python' }: { code: string; lang?: string }) {
  return (
    <div
      className="rounded-lg p-4 font-mono text-xs leading-6 relative overflow-hidden"
      style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(168,85,247,0.15)' }}
    >
      <div className="flex items-center gap-1.5 mb-3">
        <span className="size-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
        <span className="size-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
        <span className="size-2 rounded-full" style={{ background: 'rgba(168,85,247,0.4)' }} />
        <span className="ml-2 font-mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>{lang}</span>
      </div>
      <pre style={{ color: 'rgba(192,132,252,0.9)', margin: 0, whiteSpace: 'pre-wrap' }}>{code}</pre>
    </div>
  )
}