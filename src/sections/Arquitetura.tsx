import GridBg from "@/components/ui/GridBg"
import Glow from "@/components/ui/Glow"
import SectionLabel from "@/components/ui/SectionLabel"
import CodeBlock from "@/components/ui/CodeBlock"

import { STACK } from "@/data/portfolio"

import { useState } from "react"

export default function Arquitetura() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="arquitetura"
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)', minHeight: '90vh' }}
    >
      <GridBg />
      <Glow cx="50%" cy="30%" opacity={0.08} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
        <div className="mb-16 max-w-xl">
          <SectionLabel>Arquitetura</SectionLabel>
          <h2 className="text-5xl font-bold" style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.03em' }}>
            Stack construída
            <br /><span style={{ color: 'rgba(255,255,255,0.2)' }}>para durar.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Stack pills */}
          <div className="flex flex-col gap-2">
            {STACK.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="flex items-center justify-between rounded-xl px-6 py-4 text-left transition-all duration-200 w-full"
                style={{
                  background: active === i ? 'rgba(168,85,247,0.1)' : 'rgba(255,255,255,0.02)',
                  border: active === i ? `1px solid rgba(168,85,247,0.3)` : '1px solid rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(14px)',
                  boxShadow: active === i ? '0 0 24px rgba(168,85,247,0.1)' : 'none',
                  cursor: 'pointer',
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="size-2 rounded-full"
                    style={{ background: s.color, boxShadow: active === i ? `0 0 8px ${s.color}` : 'none' }}
                  />
                  <span className="text-sm font-medium" style={{ color: active === i ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.55)' }}>
                    {s.name}
                  </span>
                </div>
                <span className="font-mono text-xs" style={{ color: active === i ? 'rgba(168,85,247,0.7)' : 'rgba(255,255,255,0.22)' }}>
                  {s.role}
                </span>
              </button>
            ))}
          </div>

          {/* Right: diagram + code */}
          <div className="flex flex-col gap-4">
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.015)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1607799632518-da91dd151b38?w=700&h=340&fit=crop&auto=format"
                alt="Diagrama de arquitetura da plataforma"
                className="w-full block"
                style={{ opacity: 0.75 }}
              />
              <div className="px-5 py-4">
                <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.28)' }}>
                  Diagrama simplificado da arquitetura — dados fluem da esquerda (fontes) para a direita (dashboard).
                </p>
              </div>
            </div>

            <CodeBlock
              lang={STACK[active].name.toLowerCase()}
              code={[
                `# ${STACK[active].name} — ${STACK[active].role}`,
                active === 0 ? `async def pipeline():\n  raw = await sources.collect()\n  clean = transform(raw)\n  await db.upsert(clean)` :
                active === 1 ? `const stream = useWebSocket<KPI[]>(\n  "/api/metrics/live"\n)\nconst kpis = stream.data ?? []` :
                active === 2 ? `const Dashboard = () => (\n  <Grid>\n    <KPICard data={kpis} />\n    <ChartPanel />\n  </Grid>\n)` :
                active === 3 ? `CREATE TABLE metrics (\n  id    SERIAL PRIMARY KEY,\n  ts    TIMESTAMPTZ NOT NULL,\n  value NUMERIC(12,4)\n) PARTITION BY RANGE (ts);` :
                active === 4 ? `services:\n  api:\n    image: lattice/api:latest\n    ports: ["8000:8000"]\n  db:\n    image: postgres:16` :
                `@router.get("/v1/metrics")\nasync def get_metrics(\n  period: DateRange,\n  user: Annotated[User, Depends(auth)]\n) -> list[KPI]:`,
              ].join('\n')}
            />
          </div>
        </div>
      </div>
    </section>
  )
}