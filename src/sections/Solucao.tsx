import Glow from "@/components/ui/Glow";
import SectionLabel from "@/components/ui/SectionLabel";
import { useState } from "react";

export default function Solucao() {
  const steps = [
    { icon: '◈', label: 'Coleta', desc: 'Conectores nativos para ERP, planilhas e APIs externas' },
    { icon: '◈', label: 'Processamento', desc: 'Normalização e aplicação de regras de negócio em tempo real' },
    { icon: '◈', label: 'Armazenamento', desc: 'PostgreSQL com histórico completo e particionamento por data' },
    { icon: '◈', label: 'Visualização', desc: 'Dashboard React com atualização via websocket, sem refresh' },
  ]

  return (
    <section
      id="solucao"
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '80vh' }}
    >
      <Glow cx="80%" cy="40%" opacity={0.1} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="flex flex-col gap-6">
          <SectionLabel>Solução</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Uma fonte de verdade,
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>sempre atualizada.</span>
          </h2>
          <p className="text-base leading-8" style={{ color: 'rgba(255,255,255,0.48)' }}>
            Construímos um pipeline unificado que conecta todas as fontes de dados da empresa,
            processa e valida as informações com regras de negócio configuráveis, e as entrega
            em um dashboard interativo acessível de qualquer dispositivo.
          </p>
          <p className="text-base leading-8" style={{ color: 'rgba(255,255,255,0.48)' }}>
            A arquitetura foi desenhada para crescer com o negócio: novos conectores podem ser
            adicionados sem alterar o core, e as regras de negócio são configuráveis via interface,
            sem necessidade de código.
          </p>
        </div>

        {/* Flow */}
        <div className="flex flex-col gap-3">
          {steps.map((s, i) => (
            <SolucaoStep key={i} index={i} total={steps.length} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SolucaoStep({ icon, label, desc, index, total }: { icon: string; label: string; desc: string; index: number; total: number }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="flex items-start gap-4 rounded-xl px-6 py-5 transition-all duration-200 relative"
      style={{
        background: hov ? 'rgba(168,85,247,0.07)' : 'rgba(255,255,255,0.02)',
        border: hov ? '1px solid rgba(168,85,247,0.2)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(14px)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className="flex flex-col items-center gap-1 pt-0.5">
        <span style={{ color: hov ? '#a855f7' : 'rgba(168,85,247,0.35)', fontSize: 18, lineHeight: 1 }}>{icon}</span>
        {index < total - 1 && (
          <div className="w-px flex-1 mt-1" style={{ background: 'rgba(168,85,247,0.15)', minHeight: 20 }} />
        )}
      </div>
      <div>
        <p className="text-sm font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.82)' }}>{label}</p>
        <p className="text-xs leading-5" style={{ color: 'rgba(255,255,255,0.38)' }}>{desc}</p>
      </div>
    </div>
  )
}