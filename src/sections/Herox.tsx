import Glow from '../components/ui/Glow'
import Orb from '../components/ui/Orb'
import GridBg from '../components/ui/GridBg'
import Tag from '../components/ui/Tag'

import { useProject } from '@/hooks/useProject'


export default function Hero() {


  const {
    hero,
    metrics
  } = useProject()



  return (

    <section
      id="visao-geral"
      className="relative overflow-hidden"
      style={{
        minHeight:'100vh'
      }}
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


      <div
        className="
        relative
        z-10
        flex
        flex-col
        items-center
        justify-center
        px-6
        pt-48
        pb-16
        text-center
        "
      >


        <div
          className="
          flex
          flex-col
          items-center
          gap-7
          max-w-4xl
          "
        >



          <Tag>
            {hero.tag}
          </Tag>




          <h1
            className="
            text-6xl
            md:text-[5.5rem]
            font-bold
            leading-none
            "
            style={{
              color:'rgba(255,255,255,0.92)',
              letterSpacing:'-0.045em'
            }}
          >


            {hero.title}


            <br />


            <span
              style={{
                backgroundImage:
                'linear-gradient(135deg,#a855f7 0%,#7c3aed 50%,#ec4899 100%)',

                WebkitBackgroundClip:
                'text',

                WebkitTextFillColor:
                'transparent',

                backgroundClip:
                'text'
              }}
            >

              {hero.highlight}

            </span>


          </h1>





          <p
            className="
            max-w-2xl
            text-lg
            leading-relaxed
            "
            style={{
              color:'rgba(255,255,255,0.46)'
            }}
          >

            {hero.description}

          </p>






          <div
            className="
            flex
            items-center
            gap-4
            mt-1
            "
          >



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

<div
  className="
  relative
  z-10
  mx-auto
  max-w-6xl
  px-6
  pb-0
  "
>

  <div
    className="
    relative
    rounded-t-2xl
    overflow-hidden
    "
    style={{
      border:
        '1px solid rgba(168,85,247,0.18)',

      borderBottom:
        'none',

      boxShadow:
        '0 0 80px rgba(168,85,247,0.12), 0 40px 80px rgba(0,0,0,0.6)'
    }}
  >


    <div
      className="
      flex
      items-center
      gap-2
      px-4
      py-3
      "
      style={{
        background:
          'rgba(17,17,22,0.95)',

        borderBottom:
          '1px solid rgba(255,255,255,0.06)'
      }}
    >

      <span
        className="size-2.5 rounded-full"
        style={{
          background:'rgba(255,255,255,0.1)'
        }}
      />

      <span
        className="size-2.5 rounded-full"
        style={{
          background:'rgba(255,255,255,0.1)'
        }}
      />

      <span
        className="size-2.5 rounded-full"
        style={{
          background:'rgba(168,85,247,0.4)'
        }}
      />


      <div
        className="
        mx-auto
        flex
        items-center
        gap-2
        rounded
        px-3
        py-1
        font-mono
        text-xs
        "
        style={{
          background:
          'rgba(255,255,255,0.04)',

          color:
          'rgba(255,255,255,0.25)'
        }}
      >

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


        {hero.browserUrl}

      </div>


    </div>



    <div
      className="overflow-hidden"
      style={{
        aspectRatio: '2 / 1',
        background:'#0a0a0f'
      }}
    >
      <img
        src={hero.image}
        alt={hero.highlight}
        className="w-full h-full block"
        style={{
          objectFit:'cover',
          objectPosition:'center'
        }}
      />
    </div>


    <div
      className="
      absolute
      bottom-0
      left-0
      right-0
      h-32
      "
      style={{
        background:
        'linear-gradient(to top,#000,transparent)'
      }}
    />


  </div>

</div>









      {/* METRICS */}



      <div
        className="
        relative
        z-10
        grid
        grid-cols-2
        md:grid-cols-4
        "
        style={{


          borderTop:
          '1px solid rgba(168,85,247,0.18)',


          borderBottom:
          '1px solid rgba(168,85,247,0.08)',



          boxShadow:
          '0 -20px 60px rgba(168,85,247,0.06), inset 0 1px 0 rgba(168,85,247,0.12)'


        }}
      >



        {
          metrics.map((metric,index)=>(


            <div
              key={index}
              className="
              flex
              flex-col
              gap-1.5
              px-8
              py-8
              "
              style={{


                borderRight:
                index < metrics.length -1
                ?
                '1px solid rgba(168,85,247,0.10)'
                :
                'none',



                background:
                'linear-gradient(180deg,rgba(168,85,247,0.03),rgba(255,255,255,0.01))'


              }}
            >



              <span
                className="
                font-mono
                text-2xl
                font-semibold
                "
                style={{


                  backgroundImage:
                  'linear-gradient(135deg,#c084fc,#a855f7)',


                  WebkitBackgroundClip:
                  'text',


                  WebkitTextFillColor:
                  'transparent',


                  backgroundClip:
                  'text'


                }}
              >

                {metric.value}

              </span>




              <span
                className="
                font-mono
                text-xs
                "
                style={{
                  color:
                  'rgba(255,255,255,0.28)'
                }}
              >

                {metric.label}

              </span>



            </div>


          ))
        }



      </div>




    </section>

  )

}