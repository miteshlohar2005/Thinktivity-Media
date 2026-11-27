import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ForBrands from './pages/ForBrands'
import ForInfluencers from './pages/ForInfluencers'
import Campaigns from './pages/Campaigns'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-container">
        {/* Ambient Brand Accent Glow over Warm Cream */}
        <div className="brand-background-glow" aria-hidden="true" />

        {/* Persistent Shared Header */}
        <Header />

        {/* Routed Main Content */}
        <main className="content-layer">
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
        </main>

        {/* Persistent Shared Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
