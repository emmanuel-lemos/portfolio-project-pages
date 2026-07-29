import Glow from '@/components/ui/Glow'
import Orb from '@/components/ui/Orb'
import GridBg2 from '@/components/ui/GridBg2'
import Tag from '@/components/ui/Tag'
import BrowserFrame from '@/components/ui/BrowserFrame'
import FloatingParticles from '@/components/ui/FloatingParticles'

import { HeroProps } from './Hero.types'

import { useProjectData } from '@/hooks/useProjectData'

import type { Metric } from '@/types/project'

export default function Hero({
  className = '',
}: HeroProps) {

  const {
    t,
    assets,
  } = useProjectData()



  if (!t) {

    return null

  }

  const hero =
    t.hero

  const metrics =
    t.metrics

  const heroAssets =
    assets.hero

  return (

    <section
      id="visao-geral"
      className={[
        'hero',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <FloatingParticles />
      <GridBg2 />

      <Glow
        cx="50%"
        cy="55%"
        opacity={0.14}
        size="80% 60%"
      />


      <div
        className="
          pointer-events-none
          absolute
          top-0
          left-0
          right-0
          h-32
        "
        style={{
          background:
            'linear-gradient(to bottom,#000,transparent)',
        }}
      />

      <div className="hero-content">

        <div className="hero-inner">

          <Tag>

            {hero.tag}

          </Tag>

          <h1 className="hero-title">

            {hero.title}

            <br />

            <span className="hero-highlight">

              {hero.highlight}

            </span>

          </h1>

          <p className="hero-description">

            {hero.description}

          </p>

          <div className="hero-actions">

            {hero.primaryAction && (

              <a
                href={hero.primaryAction.href}
                className="hero-cta-primary"
              >

                {hero.primaryAction.label}

              </a>

            )}

            {hero.secondaryAction && (

              <a
                href={hero.secondaryAction.href}
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                "
                style={{
                  color: 'rgba(255,255,255,0.72)',
                  textDecoration: 'none',
                }}
              >

                {hero.secondaryAction.label}

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >

                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                </svg>

              </a>

            )}

          </div>

        </div>

      </div>

      <div className="hero-mockup">

        <BrowserFrame
          address={heroAssets.browserUrl}
        >

          <div className="hero-image">

            <img
              src={heroAssets.image}
              alt={hero.highlight}
            />

          </div>

          <div className="hero-image-fade" />

        </BrowserFrame>

      </div>

      <div className="hero-metrics">

        {metrics.map(
          (
            metric: Metric,
            index: number,
          ) => (

            <div
              key={`${metric.label}-${index}`}
              className={[
                'hero-metric',

                index < metrics.length - 1
                  ? 'hero-metric-divider'
                  : '',

              ]
                .filter(Boolean)
                .join(' ')}
            >

              <span className="hero-metric-value">

                {metric.value}

              </span>

              <span className="hero-metric-label">

                {metric.label}

              </span>

            </div>

          ),
        )}

      </div>

    </section>

  )

}