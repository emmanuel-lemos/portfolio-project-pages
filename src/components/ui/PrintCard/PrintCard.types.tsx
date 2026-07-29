export interface PrintData {

  label: string

  tag: string

  desc: string

  src: string

  accent: string

  status?: string

}


export interface PrintCardProps {

  print: PrintData

  featured?: boolean


  actionLabel: string

}