import { ReactNode } from 'react'

export type HeadingAlign =
  | 'left'
  | 'center'


export interface HeadingProps {
  eyebrow?: ReactNode

  title: ReactNode

  description?: ReactNode

  align?: HeadingAlign

  className?: string
}