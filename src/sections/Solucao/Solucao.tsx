import { useState } from 'react'

import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'

import useProjectData from '@/hooks/useProjectData'

import type { SolutionStep } from '@/types/project'

import { SolucaoProps } from './Solucao.types'


export default function Solucao({
  className = '',
}: SolucaoProps) {


  const {
      t,
    } = useProjectData()
  
    if (!t) {
      return null
    }



  const solucao =
    t.solucao




  return (

    <section
      id="solucao"
      className={[
        'solution',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >


      <Glow
        cx="80%"
        cy="40%"
        opacity={0.1}
      />



      <div className="solution-content">



        <div className="solution-text">



          <SectionLabel>

            {t.sectionLabels.solucao}

          </SectionLabel>





          <h2 className="solution-title">


            {solucao.title}



            <br />



            <span className="solution-highlight">

              {solucao.highlight}

            </span>


          </h2>







          {
            solucao.description.map(
              (
                paragraph: string,
                index: number
              ) => (

                <p

                  key={index}

                  className="solution-description"

                >

                  {paragraph}

                </p>

              )
            )
          }






        </div>







        <div className="solution-flow">



          {
            solucao.steps.map(
              (
                step: SolutionStep,
                index: number
              ) => (

                <SolutionStep

                  key={`${step.label}-${index}`}

                  index={index}

                  total={
                    solucao.steps.length
                  }

                  {...step}

                />

              )
            )
          }





        </div>






      </div>





    </section>

  )

}









interface SolutionStepProps {


  icon: string


  label: string


  desc: string


  index: number


  total: number


}









function SolutionStep({


  icon,


  label,


  desc,


  index,


  total,

}: SolutionStepProps) {



  const [

    hover,

    setHover,

  ] = useState(false)





  return (



    <div


      className={[

        'solution-step',


        hover

          ? 'solution-step-active'

          : '',


      ]

        .filter(Boolean)

        .join(' ')}



      onMouseEnter={() =>

        setHover(true)

      }



      onMouseLeave={() =>

        setHover(false)

      }



    >





      <div className="solution-step-line">





        <span

          className="solution-step-icon"

          style={{

            color:

              hover

                ? '#a855f7'

                : 'rgba(168,85,247,.35)',

          }}

        >


          {icon}


        </span>







        {

          index < total - 1 && (

            <div

              className="solution-step-divider"

            />

          )

        }







      </div>







      <div>




        <p className="solution-step-title">


          {label}


        </p>







        <p className="solution-step-description">


          {desc}


        </p>





      </div>







    </div>



  )

}