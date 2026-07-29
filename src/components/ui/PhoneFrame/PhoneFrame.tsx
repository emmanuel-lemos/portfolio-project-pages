import { PhoneFrameProps } from './PhoneFrame.types'


export default function PhoneFrame({

  screen,

  position,

}: PhoneFrameProps) {


  return (

    <div

      className="phone-frame"

      data-position={position}

    >


      {/* notch superior */}

      <div className="phone-notch" />



      {/* botões laterais */}

      <div className="phone-button phone-button-left-top" />

      <div className="phone-button phone-button-left-bottom" />

      <div className="phone-button phone-button-right" />





      {/* tela */}

      <div className="phone-screen">


        <img

          src={screen.src}

          alt={screen.title}

          className="phone-image"

          loading="lazy"

        />


        <div className="phone-overlay" />


      </div>





      {/* reflexo vidro */}

      <div className="phone-glare" />


    </div>

  )

}