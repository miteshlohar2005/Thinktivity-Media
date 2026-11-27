import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Narrative from './components/Narrative/Narrative'
import Work from './components/Work/Work'
import Capabilities from './components/Capabilities/Capabilities'
import Testimonial from './components/Testimonial/Testimonial'
import CTA from './components/CTA/CTA'
import Footer from './components/Footer/Footer'
import CalBookingButton from './components/CalBookingButton/CalBookingButton'
import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Background - Clean Warm Cream with subtle ambient brand accents */}
      <div className="brand-background-glow" aria-hidden="true" />

      {/* Content layer */}
      <div className="content-layer">
        <Header />
        <main>
          <Hero />
          <Narrative />
          <Work />
          <Capabilities />
          <Testimonial />
          <CTA />
        </main>
        <Footer />
      </div>
      <CalBookingButton floating showFreeBadge>
        Book Free Call
      </CalBookingButton>
    </div>
  )
}

export default App
