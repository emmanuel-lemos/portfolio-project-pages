import { useState } from 'react'

import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'

import { useProjectData } from '@/hooks/useProjectData'

import type { Aprendizado } from '@/types/project'

import { AprendizadosProps } from './Aprendizados.types'

export default function Aprendizados({
  className = '',
}: AprendizadosProps) {

  const {
  t,
    } = useProjectData()


    if (!t) {
      return null
    }


  const aprendizados =
    t.aprendizados

  return (

    <section
      id="aprendizados"
      className={[
        'lessons',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <Glow
        cx="30%"
        cy="60%"
        opacity={0.08}
      />

      <div className="lessons-content">

        <div className="lessons-header">

          <SectionLabel>

            {t.sectionLabels.aprendizados}

          </SectionLabel>

          <h2 className="lessons-title">

            {aprendizados.title}

            <br />

            <span className="lessons-highlight">

              {aprendizados.highlight}

            </span>

          </h2>

        </div>

        <div className="lessons-grid">

          {aprendizados.cards.map(
            (item: Aprendizado) => (

              <LessonCard
                key={item.title}
                {...item}
              />

            ),
          )}

        </div>

      </div>

    </section>

  )

}

interface LessonCardProps
  extends Aprendizado {}

function LessonCard({

  icon,

  title,

  desc,

}: LessonCardProps) {

  const [

    hover,

    setHover,

  ] = useState(false)

  return (

    <div
      className={[
        'lesson-card',

        hover
          ? 'lesson-card-active'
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

      <span
        className="lesson-card-icon"
        style={{
          color: hover
            ? '#a855f7'
            : 'rgba(168,85,247,.35)',
        }}
      >

        {icon}

      </span>

      <div className="lesson-card-content">

        <h3 className="lesson-card-title">

          {title}

        </h3>

        <p className="lesson-card-description">

          {desc}

        </p>

      </div>

    </div>

  )

}