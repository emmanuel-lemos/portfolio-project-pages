import { useState, useEffect, useCallback } from 'react'
import projects from '@/data/projects'

import RobotCat from "@/components/ui/RobotCat";

const REDIRECT_SECONDS = 12

import '../../../styles/notfound.css'

function FloatingParticle({ x, y, delay, size }: { x: number; y: number; delay: number; size: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(196,132,252,0.8) 0%, rgba(157,78,221,0.3) 60%, transparent 100%)`,
        animation: `cat-float ${3 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        filter: 'blur(1px)',
        pointerEvents: 'none',
      }}
    />
  )
}

const PARTICLES = [
  { x: 8,  y: 20, delay: 0,   size: 4 },
  { x: 15, y: 70, delay: 1.2, size: 6 },
  { x: 85, y: 15, delay: 0.5, size: 5 },
  { x: 90, y: 60, delay: 2,   size: 3 },
  { x: 50, y: 8,  delay: 0.8, size: 4 },
  { x: 70, y: 85, delay: 1.5, size: 7 },
  { x: 25, y: 90, delay: 0.3, size: 3 },
  { x: 92, y: 80, delay: 1.8, size: 5 },
  { x: 5,  y: 50, delay: 2.4, size: 4 },
  { x: 60, y: 5,  delay: 1.1, size: 6 },
]

function getRandomProject() {
  const routes = Object.keys(projects).map(
    (slug) => `/projects/${slug}`,
  )

  const index = Math.floor(
    Math.random() * routes.length,
  )

  return routes[index]
}

export default function NotFoundProject() {
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS)
  const [redirected, setRedirected] = useState(false)
  const [glitching, setGlitching] = useState(false)

  const handleRedirect = useCallback(() => {
  setRedirected(true)

  const project = getRandomProject()

  setTimeout(() => {
    window.location.href = project
  }, 600)

  }, [])

  // Countdown
  useEffect(() => {
    if (redirected) return
    if (seconds <= 0) {
      handleRedirect()
      return
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, redirected, handleRedirect])

  // Random glitch burst
  useEffect(() => {
    const trigger = () => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 320)
    }
    const id = setInterval(trigger, 4500 + Math.random() * 3000)
    return () => clearInterval(id)
  }, [])

  const progress = ((REDIRECT_SECONDS - seconds) / REDIRECT_SECONDS) * 100

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, #1a0533 0%, #0d0120 40%, #04000d 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Inter", system-ui, sans-serif',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(157,78,221,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(157,78,221,0.06) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }} />

      {/* Top vignette glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '40vh', pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 100% at 50% 0%, rgba(124,58,237,0.18) 0%, transparent 100%)',
      }} />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => <FloatingParticle key={i} {...p} />)}

      {/* Scanlines overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)',
        animation: 'scanlines 8s linear infinite',
        opacity: 0.6,
      }} />

      {/* === MAIN GLASS CARD === */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '680px',
          margin: '0 24px',
          padding: '48px 40px 44px',
          borderRadius: '28px',
          background: 'rgba(20, 5, 50, 0.55)',
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          border: '1px solid rgba(157, 78, 221, 0.28)',
          animation: 'pulse-glow 4s ease-in-out infinite',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0',
        }}
      >
        {/* Inner top rim */}
        <div style={{
          position: 'absolute', top: 0, left: '15%', right: '15%', height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(196,132,252,0.6), transparent)',
        }} />

        {/* "404" label top-right corner badge */}
        <div style={{
          position: 'absolute', top: '20px', right: '24px',
          padding: '4px 12px', borderRadius: '8px',
          background: 'rgba(157,78,221,0.15)',
          border: '1px solid rgba(157,78,221,0.35)',
          fontSize: '11px', letterSpacing: '0.15em', color: '#c084fc',
          fontFamily: '"JetBrains Mono", monospace',
          textTransform: 'uppercase',
        }}>
          ERR_404
        </div>

        {/* === CAT === */}
        <div
          style={{
            width: '200px',
            height: '220px',
            marginBottom: '24px',
            animation: 'cat-float 4s ease-in-out infinite',
            filter: glitching
              ? 'drop-shadow(0 0 24px #a855f7) hue-rotate(40deg) saturate(2)'
              : 'drop-shadow(0 0 20px rgba(168,85,247,0.7)) drop-shadow(0 0 60px rgba(124,58,237,0.3))',
            transition: 'filter 0.1s',
          }}
        >
          <RobotCat />
        </div>

        {/* 404 number with glitch */}
        <div
          className="glitch-text"
          data-text="404"
          style={{
            fontSize: '88px',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            marginBottom: '8px',
            color: '#e9d5ff',
            animation: 'rgb-shift 6s ease-in-out infinite',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          404
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: '24px',
          fontWeight: '600',
          color: '#f5f3ff',
          margin: '0 0 12px',
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}>
          Oops, essa página não existe
        </h1>

        {/* Subtext */}
        <p style={{
          fontSize: '15px',
          color: 'rgba(196,132,252,0.7)',
          textAlign: 'center',
          margin: '0 0 32px',
          lineHeight: '1.65',
          maxWidth: '420px',
        }}>
          Parece que o gato robô apagou essa rota com as patinhas.
          <br />
          Você será direcionado automaticamente para um dos meus projetos.
        </p>

        {/* Progress bar */}
        <div style={{
          width: '100%',
          height: '3px',
          borderRadius: '99px',
          background: 'rgba(157,78,221,0.2)',
          marginBottom: '28px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${100 - progress}%`,
            borderRadius: '99px',
            background: 'linear-gradient(90deg, #7c3aed, #c084fc, #e879f9)',
            transition: 'width 1s linear',
            boxShadow: '0 0 12px rgba(196,132,252,0.8)',
          }} />
        </div>

        {/* CTA Button */}
        <button
          onClick={handleRedirect}
          disabled={redirected}
          style={{
            width: '100%',
            padding: '14px 28px',
            borderRadius: '14px',
            fontSize: '15px',
            fontWeight: '600',
            letterSpacing: '-0.01em',
            cursor: redirected ? 'not-allowed' : 'pointer',
            border: '1px solid rgba(196,132,252,0.5)',
            background: redirected
              ? 'rgba(157,78,221,0.15)'
              : 'linear-gradient(135deg, rgba(124,58,237,0.7) 0%, rgba(157,78,221,0.5) 100%)',
            color: '#f5f3ff',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 0 24px rgba(157,78,221,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
            transition: 'all 0.2s ease',
            marginBottom: '16px',
            outline: 'none',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => {
            if (!redirected) {
              e.currentTarget.style.boxShadow = '0 0 40px rgba(157,78,221,0.6), inset 0 1px 0 rgba(255,255,255,0.12)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 0 24px rgba(157,78,221,0.35), inset 0 1px 0 rgba(255,255,255,0.08)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          {redirected ? '✦ Redirecionando...' : '✦ Redirecionar agora'}
        </button>

        {/* Countdown text */}
        <p style={{
          fontSize: '13px',
          color: 'rgba(167,139,250,0.55)',
          margin: 0,
          letterSpacing: '0.02em',
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          <span style={{ color: '#a855f7', opacity: seconds % 2 === 0 ? 1 : 0.5, transition: 'opacity 0.5s' }}>●</span>
          {redirected
            ? 'Até logo, humano 👋'
            : (
              <>
                redirecionando em{' '}
                <span style={{ color: '#c084fc', fontWeight: '700', minWidth: '16px', textAlign: 'center' }}>
                  {seconds}s
                </span>
              </>
            )
          }
          {!redirected && (
            <span style={{ animation: 'blink-cursor 1s step-end infinite', color: '#7c3aed' }}>_</span>
          )}
        </p>

        {/* Bottom inner rim */}
        <div style={{
          position: 'absolute', bottom: 0, left: '20%', right: '20%', height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(157,78,221,0.3), transparent)',
        }} />
      </div>

      {/* Corner decorations */}
      <div style={{ position: 'absolute', top: '32px', left: '32px', opacity: 0.25, pointerEvents: 'none' }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <line x1="0" y1="0" x2="20" y2="0" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="0" y2="20" stroke="#a855f7" strokeWidth="1.5" />
        </svg>
      </div>
      <div style={{ position: 'absolute', bottom: '32px', right: '32px', opacity: 0.25, pointerEvents: 'none', transform: 'rotate(180deg)' }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <line x1="0" y1="0" x2="20" y2="0" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="0" y2="20" stroke="#a855f7" strokeWidth="1.5" />
        </svg>
      </div>

      {/* System status footer */}
      <div style={{
        position: 'absolute', bottom: '20px', left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: '24px',
        fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(124,58,237,0.35)',
        fontFamily: 'monospace', pointerEvents: 'none',
        textTransform: 'uppercase',
      }}>
        <span>SYSTEM::ONLINE</span>
        <span style={{ color: 'rgba(157,78,221,0.3)' }}>◆</span>
        <span>CAT_BOT v2.4.0</span>
        <span style={{ color: 'rgba(157,78,221,0.3)' }}>◆</span>
        <span>STATUS::LOST</span>
      </div>
    </div>
  )
}
