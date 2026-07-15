import { ReactNode } from 'react'

export type ContainerSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'

export interface ContainerProps {
  children: ReactNode

  size?: ContainerSize

  className?: string
}