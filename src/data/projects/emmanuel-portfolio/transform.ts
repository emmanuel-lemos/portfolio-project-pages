import type {
  ProjectAssets,
  ProjectLocale,
  ResponsiveScreen,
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




    const desktopHero: ResponsiveScreen = {

      ...locale.responsividade.desktop.hero,

      src:
        desktopImages[0],

    }




    const desktopItems =

      locale.responsividade.desktop.items.map(

        (item,index) => ({

          ...item,

          src:
            desktopImages[index + 1],

        })

      )




    const mobileLeft: ResponsiveScreen = {

      ...locale.responsividade.mobile.left,

      src:
        mobileImages[0],

    }




    const mobileHero: ResponsiveScreen = {

      ...locale.responsividade.mobile.hero,

      src:
        mobileImages[1],

    }




    const mobileRight: ResponsiveScreen = {

      ...locale.responsividade.mobile.right,

      src:
        mobileImages[2],

    }




    const mobileItems =

      locale.responsividade.mobile.items.map(

        (item,index) => ({

          ...item,

          src:
            mobileImages[index + 3],

        })

      )





    responsive = {


      ...locale.responsividade,


      desktop: {

        ...locale.responsividade.desktop,

        hero:
          desktopHero,

        items:
          desktopItems,

      },


      mobile: {

        ...locale.responsividade.mobile,

        left:
          mobileLeft,

        hero:
          mobileHero,

        right:
          mobileRight,

        items:
          mobileItems,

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