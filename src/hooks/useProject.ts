import { useContext } from 'react'

import { ProjectContext } from '@/context/ProjectContext'


export function useProject(){

  const context = useContext(ProjectContext)


  if(!context){

    throw new Error(
      'useProject deve ser usado dentro de um ProjectProvider'
    )

  }


  const { project } = context


  return {

    project,

    hero: project.hero,

    navLinks: project.navLinks,

    metrics: project.metrics,

    stack: project.stack,

    implementacao: project.implementacao,

    resultados: project.resultados,

    aprendizados: project.aprendizados,

    contato: project.contato,

    slug: project.slug

  }

}