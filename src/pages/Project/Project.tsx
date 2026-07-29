import {
  useParams,
} from 'react-router-dom'

import App from '@/App'

import {
  ProjectProvider,
} from '@/context/ProjectContext'

import projects from '@/data/projects'

import NotFoundProject from '@/pages/NotFoundProject'

import type {
  ProjectProps,
} from './Project.types'

export default function Project({}: ProjectProps) {

  const { slug } = useParams()

  const project =
    slug
      ? projects[
          slug as keyof typeof projects
        ]
      : null

  if (!project) {

    return <NotFoundProject />

  }

  return (

    <ProjectProvider project={project}>

      <App />

    </ProjectProvider>

  )

}