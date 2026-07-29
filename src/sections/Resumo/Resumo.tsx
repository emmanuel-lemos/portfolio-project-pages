import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'

import { useProjectData } from '@/hooks/useProjectData'

import type { SummaryItem } from '@/types/project'

import { ResumoProps } from './Resumo.types'

export default function Resumo({
  className = '',
}: ResumoProps) {

  const {
    t,
  } = useProjectData()

  if (!t) {
    return null
  }

  const resumo =
    t.resumo

  const links =
    t.meta.links

  return (

    <section
      id="resumo"
      className={[
        'summary',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <Glow
        cx="70%"
        cy="50%"
        opacity={0.07}
      />

      <div className="summary-content">

        <div className="summary-info">

          <SectionLabel>

            {t.sectionLabels.resumo}

          </SectionLabel>

          <div className="summary-list">

            {resumo.infos.map(
              (
                item: SummaryItem,
              ) => (

                <div
                  key={item.k}
                  className="summary-item"
                >

                  <span className="summary-key">

                    {item.k}

                  </span>

                  <span className="summary-value">

                    {item.v}

                  </span>

                </div>

              ),
            )}

            <div className="resumo-links">

              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-footer-link"
              >

                GitHub

              </a>

              <a
                href={links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-footer-link"
              >

                Live / Demo

              </a>

            </div>

          </div>

        </div>

        <div className="summary-text">

          <h2 className="summary-title">

            {resumo.title}

            <br />

            <span className="summary-highlight">

              {resumo.highlight}

            </span>

          </h2>

          <div className="summary-paragraphs">

            {resumo.paragraphs.map(
              (
                paragraph: string,
                index: number,
              ) => (

                <p
                  key={`${index}-${paragraph.slice(0, 15)}`}
                  className="summary-description"
                >

                  {paragraph}

                </p>

              ),
            )}

          </div>

        </div>

      </div>

    </section>

  )

}