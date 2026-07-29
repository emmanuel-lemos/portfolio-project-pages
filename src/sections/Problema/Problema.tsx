import { useState } from 'react'

import GridBg from '@/components/ui/GridBg'
import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'

import { useProjectData } from '@/hooks/useProjectData'

import type { ProblemItem } from '@/types/project'

import { ProblemaProps } from './Problema.types'

export default function Problema({
  className = '',
}: ProblemaProps) {

  const {
    t,
  } = useProjectData()

  if (!t) {
    return null
  }

  const problema = t.problema

  return (

    <section
      id="problema"
      className={[
        'problem',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <GridBg />

      <Glow
        cx="20%"
        cy="50%"
        opacity={0.09}
      />

      <div className="problem-content">

        <div className="problem-header">

          <SectionLabel>

            {t.sectionLabels.problema}

          </SectionLabel>

          <h2 className="problem-title">

            {problema.title}

            <br />

            <span className="problem-title-muted">

              {problema.highlight}

            </span>

          </h2>

        </div>

        <div className="problem-grid">

          {problema.items.map(
            (item: ProblemItem) => (

              <ProblemCard
                key={item.n}
                {...item}
              />

            ),
          )}

        </div>

        <div className="problem-quote">

          <div className="problem-quote-line" />

          <p className="problem-quote-text">

            "{problema.quote}"

          </p>

          <span className="problem-quote-author">

            — {problema.quoteAuthor}

          </span>

        </div>

      </div>

    </section>

  )

}

interface ProblemCardProps
  extends ProblemItem {}

function ProblemCard({

  n,

  title,

  desc,

}: ProblemCardProps) {

  const [

    hover,

    setHover,

  ] = useState(false)

  return (

    <div

      className="problem-card"

      style={{

        background: hover
          ? 'rgba(255,255,255,.04)'
          : 'rgba(255,255,255,.02)',

        border: hover
          ? '1px solid rgba(168,85,247,.18)'
          : '1px solid rgba(255,255,255,.07)',

      }}

      onMouseEnter={() =>
        setHover(true)
      }

      onMouseLeave={() =>
        setHover(false)
      }

    >

      {hover && (

        <div className="problem-card-glow" />

      )}

      <span className="problem-card-number">

        {n}

      </span>

      <h3 className="problem-card-title">

        {title}

      </h3>

      <p className="problem-card-description">

        {desc}

      </p>

    </div>

  )

}