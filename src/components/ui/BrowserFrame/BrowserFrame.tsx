import { BrowserFrameProps } from './BrowserFrame.types'

export default function BrowserFrame({
  children,
  address,
  className = '',
}: BrowserFrameProps) {
  return (
    <div
      className={[
        'browser',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <div className="browser-frame">

        <div className="browser-header">

          <div className="browser-dots">

            <span />
            <span />
            <span />

          </div>


          <div className="browser-address">

            {address}

          </div>

        </div>


        <div className="browser-content">

          {children}

        </div>


      </div>

    </div>
  )
}