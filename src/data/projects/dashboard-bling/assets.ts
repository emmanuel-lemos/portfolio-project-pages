import type { ProjectAssets } from '@/types/project'


const basePath =
  '/projects/dashboard-bling'



const assets: ProjectAssets = {


  /*
  ======================================================
  CAPA
  ======================================================
  */

  cover:
    `${basePath}/cover.webp`,





  /*
  ======================================================
  HERO
  ======================================================
  */

  hero: {

    image:
      `${basePath}/hero.webp`,


    browserUrl:
      'emmanuellemos.dev/projects/dashboard-bling',

  },






  /*
  ======================================================
  ARQUITETURA
  ======================================================
  */

  architecture: {

    image:
      `${basePath}/arch.webp`,

  },







  /*
  ======================================================
  PRINTS
  ======================================================
  */

  prints: {

    web: {

      first:
        `${basePath}/prints/print1.webp`,


      second:
        `${basePath}/prints/print2.webp`,


      third:
        `${basePath}/prints/print3.webp`,

    },

  },









  /*
  ======================================================
  RESPONSIVIDADE
  ======================================================
  */

  responsive: {


    /*
    ------------------------------------------------------
    Desktop
    ------------------------------------------------------
    */

    desktop: {


      hero:
        `${basePath}/responsive/desktop/hero.webp`,



      items: [

        `${basePath}/responsive/desktop/responsive1_desktop.webp`,


        `${basePath}/responsive/desktop/responsive2_desktop.webp`,


        `${basePath}/responsive/desktop/responsive3_desktop.webp`,

      ],

    },









    /*
    ------------------------------------------------------
    Mobile
    ------------------------------------------------------
    */

    mobile: {


      left:
        `${basePath}/responsive/mobile/responsive2_mobile.webp`,



      hero:
        `${basePath}/responsive/mobile/responsive1_mobile.webp`,



      right:
        `${basePath}/responsive/mobile/responsive3_mobile.webp`,




      items: [

        `${basePath}/responsive/mobile/responsive1_mobile.webp`,


        `${basePath}/responsive/mobile/responsive2_mobile.webp`,


        `${basePath}/responsive/mobile/responsive3_mobile.webp`,

      ],

    },

  },


}



export default assets