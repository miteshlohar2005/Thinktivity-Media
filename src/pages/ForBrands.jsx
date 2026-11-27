import { Link } from 'react-router-dom'
import './Pages.css'

export default function ForBrands() {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">Brand Partnerships</span>
          </div>
          <h1 className="page-title">
            For <span className="text-accent">Brands</span>
          </h1>
          <p className="page-subtitle">
            Scale your brand presence through high-impact influencer collaborations that cut through digital noise and drive real business outcomes.
          </p>
        </header>

        <section className="page-content-grid">
          <div className="page-card">
            <div className="card-badge mono">01</div>
            <h2 className="card-title">Vetted Creator Roster</h2>
            <p className="card-desc">
              Gain access to curated creators with authentic followings, verified engagement rates, and professional reliability across key verticals.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">02</div>
            <h2 className="card-title">Complete Execution</h2>
            <p className="card-desc">
              We handle the heavy lifting: contracts, creative briefs, feedback rounds, compliance, scheduling, and post-campaign analytics.
            </p>
          </div>

          <div className="page-card">
            <div className="card-badge mono">03</div>
            <h2 className="card-title">Performance Focused</h2>
            <p className="card-desc">
              Every campaign is tailored around your specific commercial goals—whether driving top-of-funnel reach, engagement, or conversions.
            </p>
          </div>
        </section>

        <section className="page-cta-strip">
          <div className="cta-strip-inner">
            <h2 className="cta-strip-title">Ready to launch your next brand campaign?</h2>
            <Link to="/contact" className="btn btn-primary">
              Partner With Us <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
