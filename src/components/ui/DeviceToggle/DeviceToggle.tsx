import {
  DeviceToggleProps,
  DeviceType,
} from './DeviceToggle.types'

const DEVICES: DeviceType[] = [
  'desktop',
  'mobile',
]

export default function DeviceToggle({

  value,

  onChange,

}: DeviceToggleProps) {

  return (

    <div className="device-toggle">

      {

        DEVICES.map((device) => (

          <button

            key={device}

            type="button"

            onClick={() =>
              onChange(device)
            }

            className={[
              'device-toggle-button',

              value === device
                ? 'active'
                : '',

            ]
              .filter(Boolean)
              .join(' ')}

          >

            {

              device === 'desktop'
                ? (

                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                  >

                    <rect
                      x="1"
                      y="1"
                      width="11"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1"
                    />

                    <path
                      d="M4 12h5M6.5 9v3"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />

                  </svg>

                )
                : (

                  <svg
                    width="11"
                    height="13"
                    viewBox="0 0 11 13"
                    fill="none"
                  >

                    <rect
                      x="1"
                      y="1"
                      width="9"
                      height="11"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1"
                    />

                    <circle
                      cx="5.5"
                      cy="10"
                      r=".75"
                      fill="currentColor"
                    />

                  </svg>

                )

            }

            <span>

              {

                device === 'desktop'
                  ? 'Desktop'
                  : 'Mobile'

              }

            </span>

          </button>

        ))

      }

    </div>

  )

}