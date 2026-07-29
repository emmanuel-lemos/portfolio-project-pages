import type {
  ImageScreen,
} from '@/types/project'


export interface DevicePrintCardProps {

  screen: ImageScreen

  device?: 'desktop' | 'mobile'

  actionLabel: string
  

}