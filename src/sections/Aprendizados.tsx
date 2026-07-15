import Glow from "@/components/ui/Glow";
import SectionLabel from "@/components/ui/SectionLabel";
import { APRENDIZADOS } from "@/data/portfolio";

import { useState } from "react";

export default function Aprendizados() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '70vh' }}
    >
      <Glow cx="30%" cy="60%" opacity={0.08} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
        <div className="mb-16 max-w-xl">
          <SectionLabel>Aprendizados</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            O que levamos
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>para o próximo projeto.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {APRENDIZADOS.map((a, i) => (
            <AprendizadoCard key={i} {...a} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AprendizadoCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="flex gap-5 rounded-xl p-7 transition-all duration-200"
      style={{
        background: hov ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)',
        border: hov ? '1px solid rgba(168,85,247,0.18)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <span style={{ color: hov ? '#a855f7' : 'rgba(168,85,247,0.35)', fontSize: 22, lineHeight: 1, flexShrink: 0 }}>{icon}</span>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.82)' }}>{title}</h3>
        <p className="text-sm leading-6" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
      </div>
    </div>
  )
}