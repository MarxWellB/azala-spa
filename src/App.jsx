import { useScrollReveal } from './hooks/useScrollReveal'

import Cursor       from './components/Cursor'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Ticker       from './components/Ticker'
import Method       from './components/Method'
import Wave         from './components/Wave'
import Treatments   from './components/Treatments'
import Quiz         from './components/Quiz'
import Team         from './components/Team'
import Testimonials from './components/Testimonials'
import Booking      from './components/Booking'
import Footer       from './components/Footer'

// Global ambient orbs sit behind everything
function Orbs() {
  return (
    <>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </>
  )
}

export default function App() {
  // wire up scroll-reveal once, globally
  useScrollReveal()

  return (
    <>
      <Cursor />
      <Orbs />
      <Navbar />

      <main>
        <Hero />
        <Ticker />

        <Method />
        <Wave top="#0E0C12" bottom="#F7F2EC" />

        <Treatments />
        <Wave top="#F7F2EC" bottom="#13101A" flip />

        <Quiz />
        <Wave top="#13101A" bottom="#0E0C12" />

        <Team />
        <Wave top="#0E0C12" bottom="#EDE5D8" flip />

        <Testimonials />
        <Wave top="#EDE5D8" bottom="#13101A" />

        <Booking />
      </main>

      <Footer />
    </>
  )
}
