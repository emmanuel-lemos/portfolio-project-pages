import { ReactNode } from 'react'

interface BrowserFrameProps {
  children: ReactNode
  address?: string
  className?: string
}

export default function BrowserFrame({
  children,
  address,
  className = '',
}: BrowserFrameProps) {
  return (
    <div
      className={[
        'browser-frame',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="browser-header">

        <div className="browser-dots">

          <span />

          <span />

          <span />

        </div>

        {address && (

          <div className="browser-address">

            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
            >
              <rect
                x="1"
                y="1"
                width="8"
                height="8"
                rx="1.5"
                stroke="currentColor"
                strokeWidth=".8"
              />
            </svg>

            {address}

          </div>

        )}

      </div>

      <div className="browser-content">

        {children}

      </div>

    </div>
  )
}