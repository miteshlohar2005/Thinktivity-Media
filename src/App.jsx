import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop'
import PageLoader from './components/PageLoader'

// Route-based code splitting for production bundle optimization
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const ForBrands = lazy(() => import('./pages/ForBrands'))
const ForInfluencers = lazy(() => import('./pages/ForInfluencers'))
const Campaigns = lazy(() => import('./pages/Campaigns'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

import './App.css'

function App() {
  return (
    <BrowserRouter>
      {/* Accessible skip link for keyboard users */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <ScrollToTop />
      
      <div className="app-container">
        {/* Ambient Brand Accent Glow over Warm Cream */}
        <div className="brand-background-glow" aria-hidden="true" />

        {/* Persistent Shared Header */}
        <Header />

        {/* Routed Main Content Landmark */}
        <main id="main-content" className="content-layer" tabIndex={-1}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/for-brands" element={<ForBrands />} />
              <Route path="/for-influencers" element={<ForInfluencers />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        {/* Persistent Shared Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
