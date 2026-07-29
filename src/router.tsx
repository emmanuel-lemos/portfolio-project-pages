import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import Project from '@/pages/Project'
import NotFoundProject from '@/pages/NotFoundProject'

export default function Router() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/projects/:slug"
          element={<Project />}
        />

        <Route
          path="*"
          element={<NotFoundProject />}
        />

      </Routes>

    </BrowserRouter>

  )

}