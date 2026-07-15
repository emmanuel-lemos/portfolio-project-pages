import GridBg from "@/components/ui/GridBg";
import Glow from "@/components/ui/Glow";
import SectionLabel from "@/components/ui/SectionLabel";

import { useState } from "react";

export default function Problema() {
  const items = [
    { n: '01', title: 'Dados fragmentados', desc: 'Informações críticas distribuídas em mais de 12 planilhas e 3 sistemas sem integração nativa.' },
    { n: '02', title: 'Latência de decisão', desc: 'Relatórios gerados manualmente levavam até 4 horas para consolidar o status do dia anterior.' },
    { n: '03', title: 'Visibilidade zero em tempo real', desc: 'Gestores não conseguiam acompanhar performance de equipes e metas durante o expediente.' },
  ]

  return (
    <section
      id="problema"
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '80vh' }}
    >
      <GridBg />
      <Glow cx="20%" cy="50%" opacity={0.09} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
        <div className="mb-16 max-w-2xl">
          <SectionLabel>Problema</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Um negócio que não
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>se via em tempo real.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item) => (
            <ProblemCard key={item.n} {...item} />
          ))}
        </div>

        {/* Quote */}
        <div
          className="mt-12 rounded-xl px-8 py-8 relative overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="absolute top-0 left-0 w-1 h-full rounded-l-xl" style={{ background: 'linear-gradient(to bottom, #a855f7, #7c3aed)' }} />
          <p className="text-lg leading-8 italic" style={{ color: 'rgba(255,255,255,0.5)' }}>
            "Nossa equipe gastava as primeiras duas horas de cada manhã apenas consolidando os números
            do dia anterior. Nunca sabíamos onde estávamos de verdade."
          </p>
          <span className="mt-4 block font-mono text-xs" style={{ color: 'rgba(168,85,247,0.6)' }}>
            — Diretor de Operações, cliente
          </span>
        </div>
      </div>
    </section>
  )
}

function ProblemCard({ n, title, desc }: { n: string; title: string; desc: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="flex flex-col gap-4 rounded-xl p-7 transition-all duration-200 relative overflow-hidden"
      style={{
        background: hov ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
        border: hov ? '1px solid rgba(168,85,247,0.18)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {hov && <div className="pointer-events-none absolute inset-0 rounded-xl" style={{ background: 'radial-gradient(circle at 30% 20%, rgba(168,85,247,0.07), transparent 70%)' }} />}
      <span className="font-mono text-xs" style={{ color: 'rgba(168,85,247,0.5)' }}>{n}</span>
      <h3 className="text-base font-semibold" style={{ color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.01em' }}>{title}</h3>
      <p className="text-sm leading-6" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
    </div>
  )
}
