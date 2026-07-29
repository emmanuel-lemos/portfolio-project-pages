import Seo from '@/components/Seo/Seo'

import Navbar from '@/components/layout/Navbar'

import ImageLightbox from '@/components/ui/ImageLightbox'


import {
  LangProvider,
} from '@/context/LangContext'


import Hero from '@/sections/Hero'
import Resumo from '@/sections/Resumo'
import Problema from '@/sections/Problema'
import Solucao from '@/sections/Solucao'
import Prints from '@/sections/Prints'
import Responsividade from '@/sections/Responsividade'
import Arquitetura from '@/sections/Arquitetura'
import Implementacao from '@/sections/Implementacao'
import Resultados from '@/sections/Resultados'
import Aprendizados from '@/sections/Aprendizados'
import Contato from '@/sections/Contato'


import useProjectData from './hooks/useProjectData'





function ProjectContent() {


  const {
      t,
    } = useProjectData()
  
    if (!t) {
      return null
    }



  return (

    <div className="app">

      <ImageLightbox />


      <Seo />


      <Navbar />



      <main>


        <Hero />



        <Resumo />



        <Problema />



        <Solucao />




        {
          t.prints && (

            <Prints />

          )
        }





        <Arquitetura />



        <Implementacao />





        {
          t.responsividade?.enabled && (

            <Responsividade />

          )
        }





        <Resultados />



        <Aprendizados />



        <Contato />



      </main>


    </div>

  )

}








export default function App() {


  return (

    <LangProvider>


      <ProjectContent />


    </LangProvider>

  )

}