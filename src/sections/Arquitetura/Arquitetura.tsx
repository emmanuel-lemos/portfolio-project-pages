import { useState } from 'react'

import GridBg from '@/components/ui/GridBg'
import Glow from '@/components/ui/Glow'
import SectionLabel from '@/components/ui/SectionLabel'
import CodeBlock from '@/components/ui/CodeBlock'

import { useProjectData } from '@/hooks/useProjectData'

import type {
  StackItem,
} from '@/types/project'

import {
  ArquiteturaProps,
} from './Arquitetura.types'



export default function Arquitetura({

  className = '',

}: ArquiteturaProps) {



  const {
    t,
    assets,
  } = useProjectData()



  if (!t) {

    return null

  }




  const arquitetura =
    t.arquitetura




  const [
    active,
    setActive,
  ] = useState(0)




  const activeStack: StackItem =
    arquitetura.stack[active]




  const activeSnippet =
    arquitetura.code.snippets.find(

      snippet =>

        snippet.tech === activeStack.name

    )





  return (

    <section

      id="arquitetura"

      className={[

        'architecture',

        className,

      ]

        .filter(Boolean)

        .join(' ')}

    >



      <GridBg />




      <Glow

        cx="50%"

        cy="30%"

        opacity={0.08}

      />






      <div className="architecture-content">





        <div className="architecture-header">



          <SectionLabel>

            {t.sectionLabels.arquitetura}

          </SectionLabel>






          <h2 className="architecture-title">



            {arquitetura.title}



            <br />



            <span className="architecture-highlight">

              {arquitetura.highlight}

            </span>



          </h2>



        </div>









        <div className="architecture-grid">







          <div className="architecture-stack">





            {
              arquitetura.stack.map(

                (

                  item: StackItem,

                  index: number

                ) => (



                  <button

                    key={item.name}

                    type="button"

                    onClick={() =>
                      setActive(index)
                    }


                    className={[

                      'architecture-stack-item',


                      active === index

                        ? 'architecture-stack-item-active'

                        : '',


                    ]

                      .filter(Boolean)

                      .join(' ')}


                  >



                    <div className="architecture-stack-left">



                      <span

                        className="architecture-stack-dot"

                        style={{

                          background:

                            item.color,


                          boxShadow:

                            active === index

                              ? `0 0 8px ${item.color}`

                              : 'none',

                        }}

                      />





                      <span className="architecture-stack-name">

                        {item.name}

                      </span>



                    </div>







                    <span className="architecture-stack-role">

                      {item.role}

                    </span>





                  </button>



                )

              )
            }





          </div>









          <div className="architecture-preview">







            <div className="architecture-diagram">





              <img

                src={
                  assets.architecture.image
                }

                alt={
                  arquitetura.diagram.caption
                }

              />







              <div className="architecture-diagram-caption">



                <p>

                  {arquitetura.diagram.caption}

                </p>



              </div>



            </div>









            <CodeBlock

              lang={

                activeSnippet?.lang ??

                activeStack.name.toLowerCase()

              }


              code={

                activeSnippet?.code ??

                '// Code unavailable.'

              }

            />





          </div>






        </div>





      </div>





    </section>

  )

}