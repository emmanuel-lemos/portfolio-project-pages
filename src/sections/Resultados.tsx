import GridBg from "@/components/ui/GridBg";
import Glow from "@/components/ui/Glow";
import SectionLabel from "@/components/ui/SectionLabel";

import { RESULTADOS } from "@/data/portfolio";
import { useState } from "react";

export default function Resultados() {
  return (
    <section
      id="resultados"
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '80vh' }}
    >
      <GridBg />
      <Glow cx="50%" cy="50%" opacity={0.1} size="80% 70%" />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
        <div className="mb-16 max-w-xl">
          <SectionLabel>Resultados</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Números que
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>falam por si.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {RESULTADOS.map((r, i) => (
            <ResultadoCard key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ResultadoCard({ value, label, desc }: { value: string; label: string; desc: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="flex flex-col gap-4 rounded-xl p-8 transition-all duration-200 relative overflow-hidden"
      style={{
        background: hov ? 'rgba(168,85,247,0.06)' : 'rgba(255,255,255,0.02)',
        border: hov ? '1px solid rgba(168,85,247,0.22)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
        boxShadow: hov ? '0 0 36px rgba(168,85,247,0.08)' : 'none',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {hov && <div className="pointer-events-none absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.5), transparent)' }} />}
      <span
        className="font-mono text-4xl font-bold"
        style={{
          backgroundImage: 'linear-gradient(135deg, #c084fc, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-0.03em',
        }}
      >
        {value}
      </span>
      <div>
        <p className="text-sm font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.8)' }}>{label}</p>
        <p className="text-sm leading-6" style={{ color: 'rgba(255,255,255,0.38)' }}>{desc}</p>
      </div>
    </div>
  )
}