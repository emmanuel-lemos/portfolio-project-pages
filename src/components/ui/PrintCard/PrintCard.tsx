import { CSSProperties, useState } from 'react'

import BrowserBar from '@/components/ui/BrowserBar'

import { useLightbox } from '@/hooks/useLightbox'

import { PrintCardProps } from './PrintCard.types'

export default function PrintCard({

  print,

  featured = false,

  actionLabel = 'Ver tela',

}: PrintCardProps) {

  const [hover, setHover] = useState(false)

  const {
    open,
  } = useLightbox()

  const url =

    print.label
      .toLowerCase()
      .replace(/\s+/g, '-')

  function handleOpen() {

    open({

      src: print.src,

      alt: print.label,

    })

  }

  return (

    <article

      className={[
        'print-card',
        featured ? 'featured' : '',
      ]
        .filter(Boolean)
        .join(' ')}

      style={
        {
          '--accent': print.accent,
        } as CSSProperties
      }

      onMouseEnter={() => setHover(true)}

      onMouseLeave={() => setHover(false)}

    >

      <div className="print-card-top-glow" />

      <BrowserBar

        url={url}

        accent={print.accent}

        status={print.status}

      />

      <div

        className={[
          'print-card-image',
          featured ? 'large' : 'medium',
        ].join(' ')}

        onClick={handleOpen}

        style={{
          cursor: 'pointer',
        }}

      >

        <img

          src={print.src}

          alt={print.label}

        />

        <div className="print-card-overlay gradient" />

        {hover && (

          <div className="print-card-overlay glow" />

        )}

        <div className="print-card-tag">

          <span>

            {print.tag}

          </span>

        </div>

      </div>

      <footer className="print-card-footer">

        <div className="print-card-content">

          <h3 className="print-card-title">

            {print.label}

          </h3>

          <p className="print-card-description">

            {print.desc}

          </p>

        </div>

        <button

          type="button"

          className="print-card-action"

          onClick={handleOpen}

        >

          <svg

            width="10"

            height="10"

            viewBox="0 0 10 10"

            fill="none"

          >

            <path

              d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"

              stroke="currentColor"

              strokeWidth="1"

              strokeLinecap="round"

              strokeLinejoin="round"

            />

          </svg>

          {actionLabel}

        </button>

      </footer>

    </article>

  )

}