import { CSSProperties } from 'react'

import { BrowserBarProps } from './BrowserBar.types'


export default function BrowserBar({

  url,

  accent,

  status = 'Ao vivo',

  hideStatus = false,

}: BrowserBarProps) {


  return (

    <div className="browser-bar">


      <div className="browser-bar-dots">

        <span className="browser-bar-dot" />

        <span className="browser-bar-dot" />

        <span

          className="browser-bar-dot active"

          style={
            {
              background: `${accent}99`,
              color: accent,
            } as CSSProperties
          }

        />

      </div>




      <div className="browser-bar-url">


        <svg

          width="9"

          height="9"

          viewBox="0 0 9 9"

          fill="none"

        >

          <rect

            x="0.5"

            y="0.5"

            width="8"

            height="8"

            rx="1.5"

            stroke="currentColor"

            strokeWidth=".7"

          />

        </svg>



        <span>

          {url}

        </span>


      </div>





      {
        !hideStatus && (

          <div

            className="browser-bar-status"

            style={{

              color: accent,

            }}

          >

            <span

              className="browser-bar-status-dot"

            />


            <span

              className="browser-bar-status-text"

            >

              {status}

            </span>


          </div>

        )
      }



    </div>

  )

}