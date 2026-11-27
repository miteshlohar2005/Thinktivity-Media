import { Link } from 'react-router-dom'
import './Pages.css'

export default function Campaigns() {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">Work & Impact</span>
          </div>
          <h1 className="page-title">
            Our Work & <span className="text-accent">Campaigns</span>
          </h1>
          <p className="page-subtitle">
            Explore how Thinktivity Media strategizes, coordinates, and executes creator partnerships across high-growth verticals.
          </p>
        </header>

        <section className="page-content-grid">
          <div className="page-card">
            <div className="card-badge mono">VERTICAL</div>
            <h2 className="card-title">Brand Awareness & Launch</h2>
            <p className="card-desc">
              Coordinated multi-creator activation waves designed to dominate feeds during key product releases, season openers, and rebrands.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">VERTICAL</div>
            <h2 className="card-title">Engagement & Community</h2>
            <p className="card-desc">
              Interactive creator-led narratives encouraging audience participation, user-generated content, and sustained engagement.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">VERTICAL</div>
            <h2 className="card-title">Conversion & Acquisition</h2>
            <p className="card-desc">
              Direct-response influencer integrations with trackable attribution, custom promo structures, and conversion-optimized messaging.
            </p>
          </div>
        </section>

        <section className="page-cta-strip">
          <div className="cta-strip-inner">
            <h2 className="cta-strip-title">Want to create an unforgettable campaign?</h2>
            <Link to="/contact" className="btn btn-primary">
              Start a Conversation <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
