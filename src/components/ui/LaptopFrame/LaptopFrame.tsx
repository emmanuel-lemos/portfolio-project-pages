import { LaptopFrameProps } from './LaptopFrame.types'


export default function LaptopFrame({

  screen,

}: LaptopFrameProps) {


  return (

    <div className="laptop-frame">



      <div className="laptop-screen">


        <div className="laptop-camera" />



        <div className="laptop-display">



          <img

            src={screen.src}

            alt={screen.title}

            className="laptop-image"

          />



          <div className="laptop-overlay" />



          <div className="laptop-glow" />



        </div>


      </div>





      <div className="laptop-base">


        <div className="laptop-hinge" />


      </div>





      <div className="laptop-shadow" />



    </div>

  )

}