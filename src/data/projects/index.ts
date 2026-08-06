import type { ProjectData } from '@/types/project'


import emmanuelPortfolio from './emmanuel-portfolio'
import dashboardBling from './dashboard-bling'
import crmBling from './crm-bling'
import apiPedidos from './api-pedidos'
import fabricaEcommerce from './fabrica-ecommerce'




const projects: Record<string, ProjectData> = {


  'emmanuel-portfolio':
    emmanuelPortfolio,


  'dashboard-bling':
    dashboardBling,

  'crm-bling':
    crmBling,

  'api-pedidos':
    apiPedidos, 

  'fabrica-ecommerce':
    fabricaEcommerce,


}



export default projects