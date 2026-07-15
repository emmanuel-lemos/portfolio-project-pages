import { useEffect, useState } from 'react'

import { useProject } from '@/hooks/useProject'

import { NavbarProps } from './Navbar.types'


export default function Navbar({
  className = '',
}: NavbarProps) {

  const { navLinks, slug } = useProject()


  const [active, setActive] = useState(
    navLinks[0]?.id ?? ''
  )


  useEffect(() => {

    const sections = navLinks
      .map(link => document.getElementById(link.id))
      .filter(Boolean)


    const observer = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            setActive(entry.target.id)

          }

        })

      },

      {
        threshold: 0.45
      }

    )


    sections.forEach(section => {

      if (section) {
        observer.observe(section)
      }

    })


    return () => observer.disconnect()


  }, [navLinks])


  return (

    <header
      className={[
        'navbar',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >


      <div className="navbar-logo">


        <div className="navbar-logo-mark">

          <svg
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
          >

            <rect
              x="1"
              y="1"
              width="4.5"
              height="4.5"
              rx="0.8"
              fill="white"
              fillOpacity="0.9"
            />

            <rect
              x="7.5"
              y="1"
              width="4.5"
              height="4.5"
              rx="0.8"
              fill="white"
              fillOpacity="0.9"
            />

            <rect
              x="1"
              y="7.5"
              width="4.5"
              height="4.5"
              rx="0.8"
              fill="white"
              fillOpacity="0.9"
            />

            <rect
              x="7.5"
              y="7.5"
              width="4.5"
              height="4.5"
              rx="0.8"
              fill="white"
              fillOpacity="0.5"
            />

          </svg>

        </div>


        <span className="navbar-logo-text">
          {slug}
        </span>


      </div>



      <nav className="navbar-links">

        {navLinks.map(link => (

          <a
            key={link.id}
            href={`#${link.id}`}
            className={[
              'navbar-link',
              active === link.id
                ? 'active'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >

            {link.label}

          </a>

        ))}

      </nav>



      <a
        href="#contato"
        className="navbar-cta"
      >
        Contato
      </a>


    </header>

  )
}