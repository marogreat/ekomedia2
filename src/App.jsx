import useScrollReveal from './hooks/useScrollReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import Services from './components/Services'
import Projects from './components/Projects'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import JoinTeam from './components/JoinTeam'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  useScrollReveal()

  return (
    <>
      <Navbar />
      <Hero />
      <StatsStrip />
      <Services />
      <Projects />
      <Pricing />
      <Contact />
      <JoinTeam />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

