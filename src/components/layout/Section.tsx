import { ReactNode } from 'react'
import Container from '../ui/Container'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
}

export default function Section({
  id,
  children,
  className = '',
  containerClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section ${className}`}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}