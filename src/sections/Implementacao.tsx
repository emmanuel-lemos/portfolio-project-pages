import Glow from "@/components/ui/Glow";
import SectionLabel from "@/components/ui/SectionLabel";
import CodeBlock from "@/components/ui/CodeBlock";
import { IMPLEMENTACAO_CARDS } from "@/data/portfolio";

import { useState } from "react";


export default function Implementacao() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '80vh' }}
    >
      <Glow cx="60%" cy="70%" opacity={0.07} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
        <div className="mb-16 max-w-xl">
          <SectionLabel>Implementação</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Da ideia ao
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>código em produção.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {IMPLEMENTACAO_CARDS.map((c, i) => (
            <ImplCard key={i} {...c} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ImplCard({ num, title, desc, code }: { num: string; title: string; desc: string; code: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="flex flex-col gap-5 rounded-xl p-7 transition-all duration-200 relative overflow-hidden"
      style={{
        background: hov ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)',
        border: hov ? '1px solid rgba(168,85,247,0.18)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        boxShadow: hov ? '0 0 30px rgba(168,85,247,0.07)' : 'none',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {hov && <div className="pointer-events-none absolute inset-0 rounded-xl" style={{ background: 'radial-gradient(circle at 20% 10%, rgba(168,85,247,0.06), transparent 65%)' }} />}
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs" style={{ color: 'rgba(168,85,247,0.5)' }}>{num}</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.01em' }}>{title}</h3>
      <p className="text-sm leading-6" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
      <CodeBlock code={code} lang="python" />
    </div>
  )
}