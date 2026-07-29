import {
  createContext,
  ReactNode,
  useState,
} from 'react'



export interface LightboxData {

  src: string

  alt?: string

}



interface LightboxContextData {


  image: LightboxData | null


  open: (
    data: LightboxData
  ) => void


  close: () => void


}



export const LightboxContext =

createContext<LightboxContextData | null>(null)





interface LightboxProviderProps {

  children: ReactNode

}





export function LightboxProvider({

  children,

}: LightboxProviderProps) {



  const [

    image,

    setImage,

  ] = useState<LightboxData | null>(null)







  function open(

    data: LightboxData

  ) {


    setImage(data)


  }







  function close() {


    setImage(null)


  }








  return (


    <LightboxContext.Provider


      value={{


        image,


        open,


        close,


      }}


    >


      {children}


    </LightboxContext.Provider>


  )


}