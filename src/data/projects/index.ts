import type { ProjectData } from '@/types/project'


import emmanuelPortfolio from './emmanuel-portfolio'
import projectExample from './project-example'



const projects: Record<string, ProjectData> = {


  'emmanuel-portfolio':
    emmanuelPortfolio,


  'project-example':
    projectExample,


}



export default projects