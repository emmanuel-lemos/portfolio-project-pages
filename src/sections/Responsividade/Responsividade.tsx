import { useState } from 'react'

import Glow from '@/components/ui/Glow'
import GridBg from '@/components/ui/GridBg'
import SectionLabel from '@/components/ui/SectionLabel'

import DeviceToggle from '@/components/ui/DeviceToggle'
import DevicePrintCard from '@/components/ui/DevicePrintCard'
import LaptopFrame from '@/components/ui/LaptopFrame'
import PhoneFrame from '@/components/ui/PhoneFrame'

import { useProjectData } from '@/hooks/useProjectData'

import { ResponsividadeProps } from './Responsividade.types'



export default function Responsividade({

  className = '',

}: ResponsividadeProps) {


  const {
    t,
    assets,
  } = useProjectData()



  if (!t) {
    return null
  }



  const responsividade = t.responsividade



  if (

    !responsividade ||

    !responsividade.enabled ||

    !assets.responsive

  ) {

    return null

  }




  const [

    tab,

    setTab,

  ] = useState<'desktop' | 'mobile'>(

    'desktop'

  )





  /*
  =====================================================
  DESKTOP
  =====================================================
  */


  const desktopHero = {

    ...responsividade.desktop.hero,

    src:

      assets.responsive.desktop.hero,

  }





  const desktopItems =

    responsividade.desktop.items.map(

      (item, index) => ({

        ...item,

        src:

          assets.responsive.desktop.items[index] ?? '',

      })

    )






  /*
  =====================================================
  MOBILE
  =====================================================
  */


  const mobileLeft = {

    ...responsividade.mobile.left,

    src:

      assets.responsive.mobile.left,

  }



  const mobileHero = {

    ...responsividade.mobile.hero,

    src:

      assets.responsive.mobile.hero,

  }



  const mobileRight = {

    ...responsividade.mobile.right,

    src:

      assets.responsive.mobile.right,

  }





  const mobileItems =

    responsividade.mobile.items.map(

      (item, index) => ({

        ...item,

        src:

          assets.responsive.mobile.items[index] ?? '',

      })

    )







  return (


    <section

      id="responsividade"

      className={[

        'responsividade',

        className,

      ]

        .filter(Boolean)

        .join(' ')}

    >



      <GridBg />



      <Glow

        cx="50%"

        cy="55%"

        opacity={0.08}

      />





      <div className="responsividade-content">





        <header className="responsividade-header">



          <SectionLabel>

            {responsividade.label}

          </SectionLabel>





          <h2 className="responsividade-title">

            {responsividade.title}


            <br />


            <span>

              {responsividade.highlight}

            </span>


          </h2>





          <p className="responsividade-description">

            {responsividade.description}

          </p>





          <DeviceToggle

            value={tab}

            onChange={setTab}

          />



        </header>







        {
          tab === 'desktop' && (

            <div className="responsividade-desktop">



              <div className="responsividade-desktop-main">


                <LaptopFrame

                  screen={desktopHero}

                />


              </div>






              {
                desktopItems.length > 0 && (


                  <div className="responsividade-device-grid">


                    {
                      desktopItems.map((item, index) => (


                        <DevicePrintCard


                          key={`desktop-${index}`}


                          screen={item}


                          device="desktop"


                          actionLabel={
                            responsividade.enlarge
                          }


                        />


                      ))

                    }


                  </div>


                )

              }





            </div>


          )

        }









        {
          tab === 'mobile' && (


            <div className="responsividade-mobile">





              <div className="responsividade-mobile-phones">


                <PhoneFrame

                  screen={mobileLeft}

                  position={0}

                />



                <PhoneFrame

                  screen={mobileHero}

                  position={1}

                />



                <PhoneFrame

                  screen={mobileRight}

                  position={2}

                />



              </div>







              {
                mobileItems.length > 0 && (


                  <div className="responsividade-device-grid">



                    {
                      mobileItems.map((item, index) => (


                        <DevicePrintCard


                          key={`mobile-${index}`}


                          screen={item}


                          device="mobile"


                          actionLabel={
                            responsividade.enlarge
                          }


                        />


                      ))

                    }



                  </div>


                )

              }




            </div>


          )

        }





      </div>



    </section>


  )

}