import { useEffect, useState } from 'react'

import { useProject } from '@/hooks/useProject'


export default function Navbar() {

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
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
      style={{
        background: 'rgba(0,0,0,0.65)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >


      {/* LOGO */}

      <div className="flex items-center gap-2.5">


        <div
          className="flex size-7 items-center justify-center rounded-md"
          style={{
            background:
              'conic-gradient(from 210deg, rgb(var(--accent)), rgb(var(--accent-2)), #5906a7, rgb(var(--accent)))',

            boxShadow:
              '0 0 18px rgb(var(--accent) / .35)',
          }}
        >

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


        <span
          className="text-sm font-semibold"
          style={{
            color:'rgb(var(--text-title))'
          }}
        >

          {slug}

        </span>


      </div>



      {/* LINKS */}

      <nav className="hidden md:flex items-center gap-7">

        {navLinks.map(link => (

          <a

            key={link.id}

            href={`#${link.id}`}

            className="text-xs font-medium transition-colors duration-150"

            style={{

              color:
                active === link.id
                ? 'rgb(var(--text-title))'
                : 'rgb(var(--text-muted))',

              textDecoration:'none'

            }}

          >

            {link.label}

          </a>

        ))}

      </nav>



      {/* CTA */}

      <a

        href="#contato"

        className="rounded-md px-4 py-1.5 text-sm font-medium transition-all"

        style={{

          background:
            'rgb(var(--accent) / .14)',

          border:
            '1px solid rgb(var(--accent) / .28)',

          color:
            'rgb(var(--accent))',

          textDecoration:'none'

        }}

      >

        Contato

      </a>


    </header>

  )

}