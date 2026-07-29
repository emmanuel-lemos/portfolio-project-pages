import SectionLabel from '@/components/ui/SectionLabel'
import PrintCard from '@/components/ui/PrintCard'

import { useProjectData } from '@/hooks/useProjectData'

import { PrintsProps } from './Prints.types'

export default function Prints({
  className = '',
}: PrintsProps) {

  const {
    t,
    assets,
  } = useProjectData()

  if (!t) {
    return null
  }

  const prints = t.prints

  const images = [
    assets.prints.web.first,
    assets.prints.web.second,
    assets.prints.web.third,
  ]

  const featuredPrint =
    prints.items.length > 0
      ? {
          ...prints.items[0],
          src: images[0],
        }
      : null

  const otherPrints = prints.items
    .slice(1)
    .map((item, index) => ({
      ...item,
      src: images[index + 1],
    }))

  return (

    <section
      id="prints"
      className={[
        'prints-section',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <div className="prints-container">

        <header className="prints-header">

          <div className="prints-header-content">

            <SectionLabel>

              {t.sectionLabels.prints}

            </SectionLabel>

            <h2 className="prints-title">

              {prints.title}

              <br />

              <span>

                {prints.highlight}

              </span>

            </h2>

          </div>

          <p className="prints-description">

            {prints.description}

          </p>

        </header>

        {featuredPrint && (

          <div className="prints-featured">

            <PrintCard

            print={featuredPrint}

            featured

            actionLabel={prints.action}

          />

          </div>

        )}

        {otherPrints.length > 0 && (

          <div className="prints-grid">

            {otherPrints.map(print => (

              <PrintCard

                key={print.label}

                print={print}

                actionLabel={prints.action}

              />

            ))}

          </div>

        )}

      </div>

    </section>

  )

}