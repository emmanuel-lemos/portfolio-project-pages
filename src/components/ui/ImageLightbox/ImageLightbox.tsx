import {
  useEffect,
} from 'react'


import {
  useLightbox,
} from '@/hooks/useLightbox'


import type {
  ImageLightboxProps,
} from './ImageLightbox.types'


import '../../../../styles/lightbox.css'



export default function ImageLightbox({

  className = '',

}: ImageLightboxProps) {



  const {

    image,

    close,

  } = useLightbox()





  useEffect(() => {


    function key(
      e: KeyboardEvent
    ) {


      if (
        e.key === 'Escape'
      ) {

        close()

      }


    }




    window.addEventListener(

      'keydown',

      key

    )




    return () => {


      window.removeEventListener(

        'keydown',

        key

      )


    }


  }, [close])






  if (!image) {

    return null

  }






  return (


    <div


      className={[

        'image-lightbox',

        className,

      ]

        .filter(Boolean)

        .join(' ')}


      onClick={close}


    >




      <div

        className="image-lightbox-glow"

      />







      <button


        className="image-lightbox-close"


        onClick={close}


        aria-label="Close image"


      >


        ×


      </button>







      <div


        className="image-lightbox-content"


        onClick={

          e => e.stopPropagation()

        }


      >




        <img


          src={image.src}


          alt={image.alt ?? ''}


        />





      </div>





    </div>


  )

}