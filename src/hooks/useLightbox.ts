import {
  useContext,
} from 'react'


import {
  LightboxContext,
} from '@/context/LightboxContext'



export function useLightbox(){


  const context =

    useContext(

      LightboxContext

    )




  if(!context){


    throw new Error(

      'useLightbox deve ser usado dentro de LightboxProvider'

    )


  }



  return context


}



export default useLightbox