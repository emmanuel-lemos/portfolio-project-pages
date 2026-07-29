import {
  useProject,
} from '@/hooks/useProject'


import {
  useLang,
} from '@/hooks/useLang'


import {
  transformProject,
} from '@/utils/transformProject'





export function useProjectData() {



  const {

    project,

    assets,

    locales,

    siteUrl,

    slug,

  } = useProject()





  const {

    lang,

    t,

    toggle,

    setLang,

  } = useLang()






  /*
  ======================================================
  CONTEÚDO TRANSFORMADO
  ======================================================
  
  Junta:

  locale atual
  +
  assets do projeto

  ======================================================
  */


  const content =

    t

      ? transformProject(

          t,

          assets,

        )

      : null
      
  return {



    /*
    ======================================================
    PROJETO
    ======================================================
    */


    project,


    assets,


    locales,


    siteUrl,


    slug,







    /*
    ======================================================
    IDIOMA
    ======================================================
    */


    lang,


    t,


    toggle,


    setLang,







    /*
    ======================================================
    CONTEÚDO PRONTO PARA COMPONENTES
    ======================================================
    */


    content,



  }


}






export default useProjectData