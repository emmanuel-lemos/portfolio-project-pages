import {
  useLang,
} from '@/hooks/useLang'



export default function LangToggle() {


  const {
    lang,
    toggle,
  } = useLang()





  return (


    <button

      onClick={toggle}

      className="lang-toggle"

    >



      <span

        className={
          lang === 'pt'
            ? 'lang-active'
            : ''
        }

      >

        PT

      </span>




      <span className="lang-separator">

        /

      </span>




      <span

        className={
          lang === 'en'
            ? 'lang-active'
            : ''
        }

      >

        EN

      </span>




    </button>


  )

}