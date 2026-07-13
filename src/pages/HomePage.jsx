import Hero from '../components/sections/Hero'
import Solutions from '../components/sections/Solutions'
import Platform from '../components/sections/Platform'
import Differentials from '../components/sections/Differentials'
import Segments from '../components/sections/Segments'
import Results from '../components/sections/Results'
import Testimonials from '../components/sections/Testimonials'
import About from '../components/sections/About'
import CtaSection from '../components/sections/CtaSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Solutions />
      <Platform />
      <Differentials />
      <Segments />
      <Results />
      <Testimonials />
      <About />
      <CtaSection />
    </>
  )
}
