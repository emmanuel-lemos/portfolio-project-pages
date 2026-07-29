import {
  createContext,
  useState,
  ReactNode,
  useContext,
} from 'react'


import {
  useProject,
} from '@/hooks/useProject'


import type {
  ProjectLocale,
} from '@/types/project'



export type Lang =
  | 'pt'
  | 'en'





interface LangContextType {

  lang: Lang

  t: ProjectLocale | null

  toggle(): void

  setLang(
    lang: Lang
  ): void

}





export const LangContext =
  createContext<LangContextType | null>(null)





interface LangProviderProps {

  children: ReactNode

}





export function LangProvider({

  children,

}: LangProviderProps) {



  const {
    project,
  } = useProject()





  const [
    lang,
    setLang,
  ] = useState<Lang>('pt')





  function toggle() {

    setLang(
      current =>
        current === 'pt'
          ? 'en'
          : 'pt'
    )

  }






  const t: ProjectLocale | null =
    project?.locales?.[lang]
    ?? null







  return (

    <LangContext.Provider

      value={{

        lang,

        t,

        toggle,

        setLang,

      }}

    >

      {children}

    </LangContext.Provider>

  )

}








export function useLang() {


  const context =
    useContext(
      LangContext
    )



  if (!context) {

    throw new Error(
      'useLang deve ser usado dentro de LangProvider'
    )

  }



  return context

}