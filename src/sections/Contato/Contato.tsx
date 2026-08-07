import GridBg from '@/components/ui/GridBg'
import Glow from '@/components/ui/Glow'
import Orb from '@/components/ui/Orb'
import SectionLabel from '@/components/ui/SectionLabel'

import { useProjectData } from '@/hooks/useProjectData'

import type { ContactLink } from '@/types/project'

import { ContatoProps } from './Contato.types'

export default function Contato({
  className = '',
}: ContatoProps) {

  const {
    t,
    assets,
  } = useProjectData()



  if (!t) {

    return null

  }

  const meta = 
   t.meta

  const contato =
    t.contato

  return (

    <section
      id="contato"
      className={[
        'contact',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <GridBg />

      <Glow
        cx="50%"
        cy="50%"
        opacity={0.12}
        size="80% 70%"
      />

      <Orb
        style={{
          top: '10%',
          right: '10%',
          opacity: 0.3,
          animation: 'float-a 6s ease-in-out infinite',
        }}
      />

      <div className="contact-content">

        <SectionLabel>

          {t.sectionLabels.contato}

        </SectionLabel>

        <h2 className="contact-title">

          {contato.title}

          <br />

          <span className="text-gradient">

            {contato.highlight}

          </span>

        </h2>

        <p className="contact-description">

          {contato.description}

        </p>

        <div className="contact-actions">

          <div className="hero-actions">

  <a
    href={contato.primaryAction.href}
    className="hero-cta-primary"
  >
    {contato.primaryAction.label}
  </a>

  <a
    href={contato.secondaryAction.href}
    target="_blank"
    rel="noopener noreferrer"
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
    {contato.secondaryAction.label}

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

</div>

        </div>

        <div className="contact-divider" />

        <div className="contact-footer-content">

          <span className="contact-footer-text">

            © {meta.year} {contato.footerName}

          </span>

          <div className="contact-footer-links">

            {contato.links.map(
              (link: ContactLink) => (

                <a
                  key={`footer-${link.label}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-footer-link"
                >

                  {link.label}

                </a>

              ),
            )}

          </div>

        </div>

      </div>

    </section>

  )

}