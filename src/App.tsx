import Navbar from '@/components/layout/Navbar'

import Hero from '@/sections/Hero'
import Contato from '@/sections/Contato'


export default function App(){

  return (

    <div className="bg-black min-h-screen">

      <Navbar />

      <Hero />

      <Contato />

    </div>

  )

}