import {
  useLightbox,
} from '@/hooks/useLightbox'

import {
  DevicePrintCardProps,
} from './DevicePrintCard.types'



export default function DevicePrintCard({

  screen,

  device = 'desktop',

  actionLabel = 'Ampliar',

}: DevicePrintCardProps) {



  const {

    open,

  } = useLightbox()






  function handleOpen() {

    open({

      src: screen.src,

      alt: screen.title,

    })

  }






  return (

    <article

      className={[

        'device-print-card',

        device === 'mobile'

          ? 'device-print-card-mobile'

          : '',

      ]

        .filter(Boolean)

        .join(' ')}

    >




      <div

        className="device-print-card-image-wrapper"

        onClick={handleOpen}

      >


        <img

          src={screen.src}

          alt={screen.title}

          className="device-print-card-image"

        />


      </div>






      <footer className="device-print-card-footer">



        <div>



          <h3>

            {screen.title}

          </h3>




          <p>

            {screen.description}

          </p>



        </div>






        <button

          type="button"

          className="device-print-card-action"

          onClick={handleOpen}

        >



          <svg

            width="11"

            height="11"

            viewBox="0 0 11 11"

            fill="none"

          >


            <path

              d="M3 8L8 3M4 3H8V7"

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