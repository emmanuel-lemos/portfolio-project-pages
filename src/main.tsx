import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'

import '../styles/index.css'

import { ProjectProvider } from '@/context/ProjectContext'
import lattice from '@/data/projects/lattice'
import ecommerce from './data/projects/ecommerce'


ReactDOM.createRoot(
  document.getElementById('root')!
).render(

  <React.StrictMode>

    <ProjectProvider project={lattice}>

      <App />

    </ProjectProvider>

  </React.StrictMode>

)