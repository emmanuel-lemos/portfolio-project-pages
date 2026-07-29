function RobotCat() {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
    >
      <defs>
        <filter id="glow-purple" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="blur1" />
          <feGaussianBlur stdDeviation="3" result="blur2" />
          <feMerge>
            <feMergeNode in="blur1" />
            <feMergeNode in="blur2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-strong" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-eye" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="body-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6b21a8" />
          <stop offset="50%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#2e1065" />
        </linearGradient>
        <linearGradient id="face-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>
        <linearGradient id="inner-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0533" />
          <stop offset="100%" stopColor="#0d0120" />
        </linearGradient>
        <radialGradient id="chest-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
        </radialGradient>
        <pattern id="circuit" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="none" />
          <path d="M0 10 H6 M14 10 H20 M10 0 V6 M10 14 V20" stroke="#a855f7" strokeWidth="0.5" strokeOpacity="0.3" />
          <circle cx="10" cy="10" r="2" fill="none" stroke="#a855f7" strokeWidth="0.5" strokeOpacity="0.3" />
          <circle cx="0" cy="0" r="1" fill="#a855f7" fillOpacity="0.2" />
          <circle cx="20" cy="20" r="1" fill="#a855f7" fillOpacity="0.2" />
        </pattern>
        <clipPath id="face-clip">
          <rect x="60" y="80" width="200" height="170" rx="24" />
        </clipPath>
      </defs>

      {/* === Shadow beneath cat === */}
      <ellipse cx="160" cy="348" rx="80" ry="10" fill="#9d4edd" fillOpacity="0.18" filter="url(#glow-purple)" />

      {/* === EARS === */}
      {/* Left ear outer */}
      <polygon points="62,108 40,52 100,80" fill="url(#body-grad)" stroke="#a855f7" strokeWidth="1.5" filter="url(#glow-purple)" />
      {/* Left ear inner */}
      <polygon points="65,100 50,65 92,82" fill="#c084fc" fillOpacity="0.5" />
      {/* Right ear outer */}
      <polygon points="258,108 280,52 220,80" fill="url(#body-grad)" stroke="#a855f7" strokeWidth="1.5" filter="url(#glow-purple)" />
      {/* Right ear inner */}
      <polygon points="255,100 270,65 228,82" fill="#c084fc" fillOpacity="0.5" />

      {/* Ear edge lines (techy) */}
      <line x1="42" y1="54" x2="62" y2="108" stroke="#e879f9" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="278" y1="54" x2="258" y2="108" stroke="#e879f9" strokeWidth="0.8" strokeOpacity="0.6" />

      {/* === BODY (torso) === */}
      <rect x="82" y="238" width="156" height="100" rx="18" fill="url(#body-grad)" stroke="#7c3aed" strokeWidth="1.5" />
      {/* Circuit pattern overlay on body */}
      <rect x="82" y="238" width="156" height="100" rx="18" fill="url(#circuit)" />
      {/* Body edge highlight */}
      <rect x="82" y="238" width="156" height="100" rx="18" fill="none" stroke="#c084fc" strokeWidth="0.5" strokeOpacity="0.4" />

      {/* Chest core (glowing orb) */}
      <circle cx="160" cy="278" r="28" fill="#0d0120" stroke="#7c3aed" strokeWidth="1.5" />
      <circle cx="160" cy="278" r="22" fill="url(#chest-glow)" filter="url(#glow-strong)" />
      <circle cx="160" cy="278" r="10" fill="#e879f9" fillOpacity="0.9" filter="url(#glow-purple)" />
      <circle cx="156" cy="274" r="4" fill="white" fillOpacity="0.6" />

      {/* Shoulder bolts */}
      <circle cx="96" cy="248" r="6" fill="#1a0533" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="96" cy="248" r="2" fill="#c084fc" />
      <circle cx="224" cy="248" r="6" fill="#1a0533" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="224" cy="248" r="2" fill="#c084fc" />

      {/* Neck connector */}
      <rect x="135" y="228" width="50" height="18" rx="4" fill="#1a0533" stroke="#7c3aed" strokeWidth="1" />
      <line x1="148" y1="232" x2="148" y2="242" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.7" />
      <line x1="160" y1="230" x2="160" y2="244" stroke="#e879f9" strokeWidth="1.5" strokeOpacity="0.8" />
      <line x1="172" y1="232" x2="172" y2="242" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.7" />

      {/* === HEAD === */}
      <rect x="55" y="82" width="210" height="155" rx="28" fill="url(#body-grad)" stroke="#a855f7" strokeWidth="2" filter="url(#glow-purple)" />
      {/* Circuit overlay on head */}
      <rect x="55" y="82" width="210" height="155" rx="28" fill="url(#circuit)" />
      {/* Head highlight edge */}
      <rect x="55" y="82" width="210" height="155" rx="28" fill="none" stroke="#c084fc" strokeWidth="0.5" strokeOpacity="0.3" />

      {/* Top head panel line (techy seam) */}
      <line x1="90" y1="88" x2="230" y2="88" stroke="#a855f7" strokeWidth="0.8" strokeOpacity="0.5" />
      <rect x="148" y="84" width="24" height="6" rx="2" fill="#7c3aed" fillOpacity="0.7" />

      {/* === FACE SCREEN === */}
      <rect x="72" y="100" width="176" height="124" rx="18" fill="url(#inner-face)" stroke="#6d28d9" strokeWidth="1.5" />
      {/* Screen scanlines */}
      <rect x="72" y="100" width="176" height="124" rx="18" fill="none"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(157,78,221,0.04) 3px, rgba(157,78,221,0.04) 4px)' }} />
      {/* Screen inner glow rim */}
      <rect x="72" y="100" width="176" height="124" rx="18" fill="none" stroke="#a855f7" strokeWidth="0.5" strokeOpacity="0.6" />

      {/* Glitch bar across screen - decorative */}
      <rect x="72" y="138" width="176" height="3" fill="#a855f7" fillOpacity="0.12" />
      <rect x="72" y="185" width="176" height="2" fill="#e879f9" fillOpacity="0.08" />

      {/* === LEFT EYE (X) === */}
      <g filter="url(#glow-eye)" style={{ animation: 'eye-glitch 6s infinite' }}>
        <circle cx="118" cy="158" r="24" fill="#1a0533" stroke="#a855f7" strokeWidth="1.5" strokeOpacity="0.6" />
        {/* X strokes */}
        <line x1="102" y1="142" x2="134" y2="174" stroke="#e879f9" strokeWidth="5" strokeLinecap="round" />
        <line x1="134" y1="142" x2="102" y2="174" stroke="#e879f9" strokeWidth="5" strokeLinecap="round" />
        {/* X glow layer */}
        <line x1="102" y1="142" x2="134" y2="174" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="134" y1="142" x2="102" y2="174" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
      </g>

      {/* === RIGHT EYE (X) === */}
      <g filter="url(#glow-eye)" style={{ animation: 'eye-glitch 6s infinite', animationDelay: '0.4s' }}>
        <circle cx="202" cy="158" r="24" fill="#1a0533" stroke="#a855f7" strokeWidth="1.5" strokeOpacity="0.6" />
        <line x1="186" y1="142" x2="218" y2="174" stroke="#e879f9" strokeWidth="5" strokeLinecap="round" />
        <line x1="218" y1="142" x2="186" y2="174" stroke="#e879f9" strokeWidth="5" strokeLinecap="round" />
        <line x1="186" y1="142" x2="218" y2="174" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="218" y1="142" x2="186" y2="174" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
      </g>

      {/* === MOUTH / status bar === */}
      <rect x="128" y="200" width="64" height="12" rx="6" fill="#1a0533" stroke="#7c3aed" strokeWidth="1" />
      <rect x="131" y="203" width="20" height="6" rx="3" fill="#a855f7" />
      <rect x="155" y="203" width="8" height="6" rx="3" fill="#6d28d9" fillOpacity="0.7" />
      <rect x="167" y="203" width="22" height="6" rx="3" fill="#4c1d95" fillOpacity="0.5" />

      {/* === WHISKERS === */}
      {/* Left whiskers */}
      <line x1="72" y1="180" x2="30" y2="172" stroke="#c084fc" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="72" y1="188" x2="28" y2="192" stroke="#c084fc" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="72" y1="175" x2="32" y2="162" stroke="#c084fc" strokeWidth="0.8" strokeOpacity="0.4" />
      {/* Right whiskers */}
      <line x1="248" y1="180" x2="290" y2="172" stroke="#c084fc" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="248" y1="188" x2="292" y2="192" stroke="#c084fc" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="248" y1="175" x2="288" y2="162" stroke="#c084fc" strokeWidth="0.8" strokeOpacity="0.4" />

      {/* Small antenna */}
      <line x1="160" y1="82" x2="160" y2="52" stroke="#a855f7" strokeWidth="2" />
      <circle cx="160" cy="48" r="6" fill="#e879f9" filter="url(#glow-purple)" />
      <circle cx="160" cy="48" r="3" fill="white" fillOpacity="0.8" />

      {/* Side panel rivets */}
      <circle cx="62" cy="120" r="3" fill="#7c3aed" stroke="#c084fc" strokeWidth="0.8" />
      <circle cx="62" cy="135" r="3" fill="#7c3aed" stroke="#c084fc" strokeWidth="0.8" />
      <circle cx="258" cy="120" r="3" fill="#7c3aed" stroke="#c084fc" strokeWidth="0.8" />
      <circle cx="258" cy="135" r="3" fill="#7c3aed" stroke="#c084fc" strokeWidth="0.8" />
    </svg>
  )
}

export default RobotCat