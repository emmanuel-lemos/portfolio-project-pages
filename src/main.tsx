import React from 'react'
import ReactDOM from 'react-dom/client'


import '../styles/index.css'


import Router from './router'


import {
  LightboxProvider,
} from '@/context/LightboxContext'





ReactDOM.createRoot(

  document.getElementById('root')!

)

.render(



  <React.StrictMode>



    <LightboxProvider>



      <Router />



    </LightboxProvider>



  </React.StrictMode>



)