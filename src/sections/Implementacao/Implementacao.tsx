import { useState } from 'react'

import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'
import CodeBlock from '@/components/ui/CodeBlock'

import { useProjectData } from '@/hooks/useProjectData'

import type { ImplementacaoCard } from '@/types/project'

import { ImplementacaoProps } from './Implementacao.types'

export default function Implementacao({
  className = '',
}: ImplementacaoProps) {

  const {
    t
  } = useProjectData()



  if (!t) {

    return null

  }

  const implementacao =
    t.implementacao

  return (

    <section
      id="implementacao"
      className={[
        'implementation',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <Glow
        cx="60%"
        cy="70%"
        opacity={0.07}
      />

      <div className="implementation-content">

        <div className="implementation-header">

          <SectionLabel>

            {t.sectionLabels.implementacao}

          </SectionLabel>

          <h2 className="implementation-title">

            {implementacao.title}

            <br />

            <span className="implementation-highlight">

              {implementacao.highlight}

            </span>

          </h2>

        </div>

        <div className="implementation-grid">

          {implementacao.cards.map(
            (
              card: ImplementacaoCard,
              index: number,
            ) => (

              <ImplementationCard
                key={`${card.num}-${index}`}
                {...card}
              />

            ),
          )}

        </div>

      </div>

    </section>

  )

}

interface ImplementationCardProps
  extends ImplementacaoCard {}

function ImplementationCard({

  num,

  title,

  desc,

  code,

  lang,

}: ImplementationCardProps) {

  const [

    hover,

    setHover,

  ] = useState(false)

  return (

    <div
      className={[
        'implementation-card',

        hover
          ? 'implementation-card-active'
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
          className="implementation-card-glow"
        />

      )}

      <div className="implementation-card-top">

        <span className="implementation-number">

          {num}

        </span>

      </div>

      <h3 className="implementation-card-title">

        {title}

      </h3>

      <p className="implementation-card-description">

        {desc}

      </p>

      <CodeBlock
        code={code}
        lang={lang}
      />

    </div>

  )

}