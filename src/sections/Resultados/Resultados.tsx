import { useState } from 'react'

import GridBg from '@/components/ui/GridBg'
import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'

import { useProjectData } from '@/hooks/useProjectData'

import type { Resultado } from '@/types/project'

import { ResultadosProps } from './Resultados.types'

export default function Resultados({
  className = '',
}: ResultadosProps) {

  const {
    t,
  } = useProjectData()

  if (!t) {
    return null
  }

  const resultados =
    t.resultados

  return (

    <section
      id="resultados"
      className={[
        'results',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <GridBg />

      <Glow
        cx="50%"
        cy="50%"
        opacity={0.1}
        size="80% 70%"
      />

      <div className="results-content">

        <div className="results-header">

          <SectionLabel>

            {t.sectionLabels.resultados}

          </SectionLabel>

          <h2 className="results-title">

            {resultados.title}

            <br />

            <span className="results-highlight">

              {resultados.highlight}

            </span>

          </h2>

        </div>

        <div className="results-grid">

          {resultados.cards.map(
            (item: Resultado) => (

              <ResultCard
                key={`${item.value}-${item.label}`}
                {...item}
              />

            ),
          )}

        </div>

      </div>

    </section>

  )

}

interface ResultCardProps
  extends Resultado {}

function ResultCard({

  value,

  label,

  desc,

}: ResultCardProps) {

  const [

    hover,

    setHover,

  ] = useState(false)

  return (

    <div

      className={[
        'results-card',

        hover
          ? 'results-card-active'
          : '',

      ]
        .filter(Boolean)
        .join(' ')}

      onMouseEnter={() =>
        setHover(true)
      }

      onMouseLeave={() =>
        setHover(false)
      }

    >

      {hover && (

        <div
          className="results-card-line"
        />

      )}

      <span className="results-card-value">

        {value}

      </span>

      <div>

        <p className="results-card-title">

          {label}

        </p>

        <p className="results-card-description">

          {desc}

        </p>

      </div>

    </div>

  )

}