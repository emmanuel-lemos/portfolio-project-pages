import Glow from '@/components/ui/Glow'
import Orb from '@/components/ui/Orb'
import GridBg from '@/components/ui/GridBg'
import Tag from '@/components/ui/Tag'
import BrowserFrame from '@/components/ui/BrowserFrame'

import { HeroProps } from './Hero.types'

import { useProject } from '@/hooks/useProject'


export default function Hero({
  className = '',
}: HeroProps) {


  const {
    hero,
    metrics
  } = useProject()



  return (

    <section
    id="visao-geral"
    className={[
        'hero',
        className,
    ]
        .filter(Boolean)
        .join(' ')}
    >


      <GridBg />


      <Glow
        cx="50%"
        cy="55%"
        opacity={0.14}
        size="80% 60%"
      />



      <Orb
        style={{
          top:'14%',
          left:'8%',
          opacity:0.45,
          animation:'float-a 5.8s ease-in-out infinite'
        }}
      />


      <Orb
        style={{
          bottom:'20%',
          right:'6%',
          opacity:0.3,
          width:220,
          height:220,
          animation:'float-b 4.6s ease-in-out infinite'
        }}
      />




      <div
        className="
        pointer-events-none
        absolute
        top-0
        left-0
        right-0
        h-32
        "
        style={{
          background:
          'linear-gradient(to bottom,#000,transparent)'
        }}
      />







      {/* CONTENT */}


    <div className="hero-content">


      <div className="hero-inner">



          <Tag>
            {hero.tag}
          </Tag>




          <h1 className="hero-title">


            {hero.title}


            <br />


            <span className="hero-highlight">

              {hero.highlight}

            </span>


          </h1>





          <p className="hero-description">

            {hero.description}

          </p>






            <div className="hero-actions">



            {
              hero.primaryAction &&

              <a
                href={hero.primaryAction.href}
                className="
                rounded-md
                px-6
                py-2.5
                text-sm
                font-semibold
                transition-all
                "
                style={{

                  background:
                  'linear-gradient(135deg,#a855f7,#7c3aed)',

                  color:'#fff',

                  textDecoration:'none',

                  boxShadow:
                  '0 0 24px rgba(168,85,247,0.38)'

                }}
              >

                {hero.primaryAction.label}

              </a>

            }





            {
              hero.secondaryAction &&


              <a
                href={hero.secondaryAction.href}
                className="
                flex
                items-center
                gap-2
                text-sm
                transition-colors
                "
                style={{
                  color:
                  'rgba(255,255,255,0.35)',

                  textDecoration:'none'
                }}
              >

                {hero.secondaryAction.label}



                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >

                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                </svg>


              </a>


            }



          </div>


        </div>


      </div>








{/* MOCKUP */}

<div className="hero-mockup">

  <BrowserFrame
    address={hero.browserUrl}
  >

    <div className="hero-image">

      <img
        src={hero.image}
        alt={hero.highlight}
      />

    </div>


    <div className="hero-image-fade" />


  </BrowserFrame>

</div>









      {/* METRICS */}



      <div className="hero-metrics">



        {
          metrics.map((metric,index)=>(


          <div
            key={index}
            className={[
              'hero-metric',
              index < metrics.length - 1
                ? 'hero-metric-divider'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >



          <span className="hero-metric-value">

                {metric.value}

              </span>




        <span className="hero-metric-label">

                {metric.label}

              </span>



            </div>


          ))
        }



      </div>




    </section>

  )

}