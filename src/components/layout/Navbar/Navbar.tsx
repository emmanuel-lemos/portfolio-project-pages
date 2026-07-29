import {
  useEffect,
  useState,
} from 'react'


import {
  useProject,
} from '@/hooks/useProject'


import {
  useLang,
} from '@/hooks/useLang'


import LangToggle from '@/components/ui/LangToggle'


import {
  NavbarProps,
} from './Navbar.types'





export default function Navbar({

  className = '',

}: NavbarProps) {



  const {
    project,
  } = useProject()



  const {
    lang,
    t,
  } = useLang()





  const navigation =
    t.navigation ?? []







  const [
    active,
    setActive,
  ] = useState(

    navigation[0]?.id ?? ''

  )








  useEffect(() => {



    setActive(
      navigation[0]?.id ?? ''
    )




    const sections =

      navigation

        .map(link => ({

          id: link.id,

          element:
            document.getElementById(
              link.id
            ),

        }))


        .filter(

          (

            section,

          ): section is {

            id:string

            element:HTMLElement

          } =>

            section.element !== null

        )








    function handleScroll(){


      const scrollPosition =

        window.scrollY +

        window.innerHeight * 0.35






      let current =

        sections[0]?.id ?? ''






      for(

        const section

        of sections

      ){



        if(

          scrollPosition >=

          section.element.offsetTop

        ){

          current =
            section.id

        }

        else {

          break

        }



      }





      setActive(current)


    }






    handleScroll()






    window.addEventListener(

      'scroll',

      handleScroll,

      {
        passive:true
      }

    )




    window.addEventListener(

      'resize',

      handleScroll

    )








    return () => {


      window.removeEventListener(

        'scroll',

        handleScroll

      )



      window.removeEventListener(

        'resize',

        handleScroll

      )



    }



  },[navigation])









  return (



    <header


      className={[

        'navbar',

        className,

      ]

        .filter(Boolean)

        .join(' ')}


    >







      {/* VOLTAR SITE */}





      <a

        href={project.siteUrl}

        className="navbar-back"

      >



        <svg

          width="14"

          height="14"

          viewBox="0 0 14 14"

          fill="none"

        >

          <path

            d="M8.5 3L4.5 7L8.5 11"

            stroke="currentColor"

            strokeWidth="1.4"

            strokeLinecap="round"

            strokeLinejoin="round"

          />

        </svg>





        <span>

          {

            lang === 'pt'

              ? 'Voltar ao site'

              : 'Back to site'

          }

        </span>



      </a>












      {/* NAVEGAÇÃO */}





      <nav

        className="navbar-links"

      >



        {

          navigation.map(link => (


            <a

              key={link.id}

              href={`#${link.id}`}


              className={[

                'navbar-link',


                active === link.id

                  ? 'active'

                  : '',


              ]

                .filter(Boolean)

                .join(' ')}


            >

              {link.label}


            </a>



          ))

        }



      </nav>













      {/* AÇÕES DIREITA */}





      <div

        className="navbar-actions"

      >





        <LangToggle />






        <a

          href="#contato"

          className="navbar-cta"

        >



          {

            lang === 'pt'

              ? 'Contato'

              : 'Contact'

          }



        </a>





      </div>






    </header>



  )

}