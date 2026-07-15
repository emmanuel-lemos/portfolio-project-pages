import { createContext, useContext } from 'react'
import type { ProjectData } from '@/types/project'


interface ProjectContextProps {
  project: ProjectData
}


export const ProjectContext = createContext<ProjectContextProps | null>(null)


interface ProjectProviderProps {
  project: ProjectData
  children: React.ReactNode
}


export function ProjectProvider({
  project,
  children
}: ProjectProviderProps) {

  return (
    <ProjectContext.Provider
      value={{ project }}
    >
      {children}
    </ProjectContext.Provider>
  )
}