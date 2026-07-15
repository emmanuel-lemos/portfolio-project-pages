import Glow from "@/components/ui/Glow"
import SectionLabel from "@/components/ui/SectionLabel"


export default function Resumo() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '60vh' }}
    >
      <Glow cx="70%" cy="50%" opacity={0.07} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        <div className="md:col-span-4">
          <SectionLabel>Resumo</SectionLabel>
          <div className="flex flex-col gap-3">
            {[
              { k: 'Cliente', v: 'Empresa de varejo B2B' },
              { k: 'Setor', v: 'Comércio & Operações' },
              { k: 'Período', v: 'Set — Out 2024' },
              { k: 'Equipe', v: '2 devs, 1 designer' },
            ].map((r) => (
              <div key={r.k} className="flex justify-between items-baseline py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{r.k}</span>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.72)' }}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-6">
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Transformar caos em clareza<br />
            <span style={{ color: 'rgba(255,255,255,0.22)' }}>em seis semanas.</span>
          </h2>
          <div className="flex flex-col gap-4">
            <p className="text-base leading-8" style={{ color: 'rgba(255,255,255,0.52)' }}>
              A empresa operava com dados espalhados em planilhas, sistemas legados e relatórios manuais —
              o que tornava impossível ter uma visão consolidada do negócio em tempo real. Cada decisão
              dependia de horas de cruzamento manual de informações.
            </p>
            <p className="text-base leading-8" style={{ color: 'rgba(255,255,255,0.52)' }}>
              O projeto entregou uma plataforma integrada com ingestão automática de dados, motor de regras
              de negócio configurável e um dashboard interativo — permitindo que gestores acompanhem KPIs,
              identifiquem anomalias e tomem decisões com dados frescos, não com dados de ontem.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}