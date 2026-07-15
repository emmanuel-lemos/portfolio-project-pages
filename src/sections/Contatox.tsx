import GridBg from "@/components/ui/GridBg"
import Glow from "@/components/ui/Glow"
import Orb from "@/components/ui/Orb"
import SectionLabel from "@/components/ui/SectionLabel"

import { useProject } from "@/hooks/useProject"


export default function Contato() {


  const {
    contato
  } = useProject()



  return (

    <section
      id="contato"
      className="relative overflow-hidden"
      style={{
        borderTop:'1px solid rgba(255,255,255,0.07)',
        minHeight:'80vh'
      }}
    >


      <GridBg />


      <Glow
        cx="50%"
        cy="50%"
        opacity={0.12}
        size="80% 70%"
      />


      <Orb
        style={{
          top:'10%',
          right:'10%',
          opacity:.3,
          animation:'float-a 6s ease-in-out infinite'
        }}
      />



      <div
        className="
          relative z-10
          max-w-6xl mx-auto
          px-8 py-32
          flex flex-col
          items-center
          text-center
          gap-8
        "
      >


        <SectionLabel>
          Contato
        </SectionLabel>




        <h2
          className="
            text-6xl
            md:text-7xl
            font-bold
            max-w-3xl
          "
          style={{
            color:'rgb(var(--text-title))',
            letterSpacing:'-0.045em'
          }}
        >


          {contato.title}


          <br />


          <span className="text-gradient">

            {contato.highlight}

          </span>


        </h2>




        <p
          className="
            max-w-lg
            text-lg
            leading-8
          "
          style={{
            color:'rgb(var(--text-secondary))'
          }}
        >

          {contato.description}

        </p>




        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            gap-4
            mt-2
          "
        >



          <a
            href={`mailto:${contato.email}`}
            className="btn-primary px-8 py-3"
          >

            Enviar mensagem

          </a>




          <a
            href={contato.linkedin}
            className="btn-secondary px-8 py-3"
          >

            Ver LinkedIn

          </a>



        </div>





        <div
          className="w-full mt-16"
          style={{
            borderTop:
            '1px solid rgba(255,255,255,0.06)'
          }}
        />






        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-between
            w-full
            gap-4
          "
        >



          <span
            className="font-mono text-xs"
            style={{
              color:'rgb(var(--text-disabled))'
            }}
          >

            © 2024 {contato.footerName}

          </span>





          <div
            className="
              flex
              items-center
              gap-6
            "
          >


            {
              contato.links.map(link=>(


                <a

                  key={link.label}

                  href={link.url}

                  className="
                    font-mono
                    text-xs
                    transition-colors
                  "

                  style={{
                    color:
                    'rgb(var(--text-disabled))',
                    textDecoration:'none'
                  }}

                >

                  {link.label}


                </a>


              ))
            }


          </div>



        </div>




      </div>



    </section>

  )

}