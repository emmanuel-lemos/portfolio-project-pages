const PARTICLES = [
  { x: 8, y: 20, delay: 0, size: 4 },
  { x: 15, y: 70, delay: 1.2, size: 6 },
  { x: 85, y: 15, delay: 0.5, size: 5 },
  { x: 90, y: 60, delay: 2, size: 3 },
  { x: 50, y: 8, delay: 0.8, size: 4 },
  { x: 70, y: 85, delay: 1.5, size: 7 },
  { x: 25, y: 90, delay: 0.3, size: 3 },
  { x: 92, y: 80, delay: 1.8, size: 5 },
]


function Particle({
  x,
  y,
  delay,
  size
}: {
  x:number
  y:number
  delay:number
  size:number
}) {
  return (
    <div
      style={{
        position:'absolute',
        left:`${x}%`,
        top:`${y}%`,
        width:size,
        height:size,
        borderRadius:'50%',
        background:
          'radial-gradient(circle, rgba(196,132,252,0.8) 0%, rgba(157,78,221,0.3) 60%, transparent 100%)',
        animation:`cat-float ${3 + delay}s ease-in-out infinite`,
        animationDelay:`${delay}s`,
        filter:'blur(1px)',
        pointerEvents:'none',
      }}
    />
  )
}


export default function FloatingParticles(){

  return (
    <>
      {PARTICLES.map((p,i)=>(
        <Particle key={i} {...p}/>
      ))}
    </>
  )
}