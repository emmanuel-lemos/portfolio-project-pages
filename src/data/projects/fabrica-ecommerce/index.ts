import type { ProjectData } from '@/types/project'

import assets from './assets'

import pt from './locales/pt'
import en from './locales/en'

import transformProject from './transform'


const project: ProjectData = {

  slug:
    'fabrica-ecommerce',


  siteUrl:
    'https://emmanuellemos.dev',


  assets,


  locales: {

    pt,

    en,

  },


}


export {
  transformProject,
}


export default project