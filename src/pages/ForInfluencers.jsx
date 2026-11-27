import { Link } from 'react-router-dom'
import './Pages.css'

export default function ForInfluencers() {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">Creator Community</span>
          </div>
          <h1 className="page-title">
            For <span className="text-accent">Influencers</span>
          </h1>
          <p className="page-subtitle">
            Partner with premium brands that align with your creative voice, values, and community, backed by transparent and professional management.
          </p>
        </header>

        <section className="page-content-grid">
          <div className="page-card">
            <div className="card-badge mono">01</div>
            <h2 className="card-title">Meaningful Brand Deals</h2>
            <p className="card-desc">
              We connect you with brands that genuinely match your niche and aesthetic, avoiding disconnected or off-brand sponsorship proposals.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">02</div>
            <h2 className="card-title">Creative Freedom</h2>
            <p className="card-desc">
              We advocate for your unique creative style while ensuring brand campaign objectives are met, giving you space to create content your audience loves.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">03</div>
            <h2 className="card-title">Seamless Coordination</h2>
            <p className="card-desc">
              Clear briefs, transparent terms, prompt communications, and dedicated support so you can focus entirely on creating great content.
            </p>
          </div>
        </section>

        <section className="page-cta-strip">
          <div className="cta-strip-inner">
            <h2 className="cta-strip-title">Join the Thinktivity Media creator network</h2>
            <Link to="/contact" className="btn btn-primary">
              Join Our Network <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
