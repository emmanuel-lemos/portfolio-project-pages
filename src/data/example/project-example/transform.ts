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

        })

      ),

  }



  /*
======================================================
RESPONSIVIDADE
======================================================
*/


let responsive = undefined



if (

  locale.responsividade &&

  assets.responsive

) {


  const desktopImages =
    assets.responsive.desktop


  const mobileImages =
    assets.responsive.mobile






  responsive = {


    ...locale.responsividade,



    desktop: {


      ...locale.responsividade.desktop,



      hero: {


        ...locale.responsividade.desktop.hero,


        src:
          desktopImages.hero,


      },



      items:


        locale.responsividade.desktop.items.map(

          (item,index) => ({


            ...item,


            src:
              desktopImages.items[index] ?? '',


          })

        ),


    },









    mobile: {


      ...locale.responsividade.mobile,



      left: {


        ...locale.responsividade.mobile.left,


        src:
          mobileImages.left,


      },



      hero: {


        ...locale.responsividade.mobile.hero,


        src:
          mobileImages.hero,


      },



      right: {


        ...locale.responsividade.mobile.right,


        src:
          mobileImages.right,


      },



      items:


        locale.responsividade.mobile.items.map(

          (item,index) => ({


            ...item,


            src:
              mobileImages.items[index] ?? '',


          })

        ),


    },


  }


}




  return {


    /*
    Dados traduzíveis
    */

    ...locale,


    /*
    Dados preparados
    */

    hero,


    architecture,


    prints,


    responsive,


  }


}


export default transformProject