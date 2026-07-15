import Container from '@/components/ui/Container'

import { SectionProps } from './Section.types'


export default function Section({
  id,
  children,
  className = '',
  containerClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        'section',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <Container
        className={containerClassName}
      >

        {children}

      </Container>

    </section>
  )
}