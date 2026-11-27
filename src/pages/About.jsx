import { Link } from 'react-router-dom'
import './Pages.css'

export default function About() {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">About Thinktivity Media</span>
          </div>
          <h1 className="page-title">
            Strategy. Creativity. <span className="text-accent">Impact.</span>
          </h1>
          <p className="page-subtitle">
            Thinktivity Media is a premier influencer marketing agency dedicated to bridging forward-thinking brands with high-performing creators.
          </p>
        </header>

        <section className="page-content-grid">
          <div className="page-card">
            <div className="card-badge mono">01</div>
            <h2 className="card-title">Strategic Vision</h2>
            <p className="card-desc">
              We look beyond vanity metrics. Every campaign is engineered with audience insights, market context, and brand alignment to ensure maximum commercial resonance.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">02</div>
            <h2 className="card-title">Creative Excellence</h2>
            <p className="card-desc">
              High-converting influencer content begins with storytelling that feels native, authentic, and compelling to the creator’s dedicated community.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">03</div>
            <h2 className="card-title">Measurable Impact</h2>
            <p className="card-desc">
              From reach and engagement to conversions and brand equity, we drive tangible results that elevate brands in saturated digital landscapes.
            </p>
          </div>
        </section>

        <section className="page-cta-strip">
          <div className="cta-strip-inner">
            <h2 className="cta-strip-title">Ready to build meaningful creator campaigns?</h2>
            <Link to="/contact" className="btn btn-primary">
              Connect With Us <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
