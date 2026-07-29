import type {
  ProjectAssets,
  ProjectLocale,
} from '@/types/project'



export function transformProject(

  locale: ProjectLocale,

  assets: ProjectAssets,

) {



  /*
  ======================================================
  HERO
  ======================================================
  */


  const hero = {

    ...locale.hero,

    image:
      assets.hero.image,

    browserUrl:
      assets.hero.browserUrl,

  }







  /*
  ======================================================
  ARQUITETURA
  ======================================================
  */


  const architecture = {

    ...locale.arquitetura,


    diagram: {

      ...locale.arquitetura.diagram,

      image:
        assets.architecture.image,

    },

  }









  /*
  ======================================================
  PRINTS
  ======================================================
  */


  const prints = {


    ...locale.prints,


    items:

      locale.prints.items.map(

        (item, index) => ({


          ...item,


          src:

            [

              assets.prints.web.first,

              assets.prints.web.second,

              assets.prints.web.third,

            ][index],


        }),


      ),


  }









  /*
  ======================================================
  RESPONSIVIDADE
  ======================================================
  */


  const responsive =

    locale.responsividade && assets.responsive

      ? {


          ...locale.responsividade,





          desktop: {


            ...locale.responsividade.desktop,





            hero: {


              ...locale.responsividade.desktop.hero,


              src:

                assets.responsive.desktop.hero,


            },





            items:


              locale.responsividade.desktop.items.map(

                (item, index) => ({


                  ...item,


                  src:

                    assets.responsive.desktop.items[index] ?? '',


                }),


              ),



          },









          mobile: {


            ...locale.responsividade.mobile,





            left: {


              ...locale.responsividade.mobile.left,


              src:

                assets.responsive.mobile.left,


            },





            hero: {


              ...locale.responsividade.mobile.hero,


              src:

                assets.responsive.mobile.hero,


            },





            right: {


              ...locale.responsividade.mobile.right,


              src:

                assets.responsive.mobile.right,


            },





            items:


              locale.responsividade.mobile.items.map(

                (item, index) => ({


                  ...item,


                  src:

                    assets.responsive.mobile.items[index] ?? '',


                }),


              ),



          },



        }

      : undefined











  return {



    /*
    ==================================================
    DADOS ORIGINAIS
    ==================================================
    */


    ...locale,





    /*
    ==================================================
    DADOS COM ASSETS INJETADOS
    ==================================================
    */


    hero,


    architecture,


    prints,


    responsividade: responsive,



  }



}





export default transformProject