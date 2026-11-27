import { Link } from 'react-router-dom'
import {
  Megaphone,
  Handshake,
  Search,
  Share2,
  PackageCheck,
  TrendingUp,
  Sparkles
} from 'lucide-react'
import { officialServices } from '../data/servicesData'
import './Pages.css'

const iconMap = {
  Megaphone,
  Handshake,
  Search,
  Share2,
  PackageCheck,
  TrendingUp,
  Sparkles
}

export default function Services() {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">Official Agency Capabilities</span>
          </div>
          <h1 className="page-title">
            Our Core <span className="text-accent">Services</span>
          </h1>
          <p className="page-subtitle">
            Thinktivity Media provides seven core influencer marketing capabilities designed to bridge forward-thinking brands with high-performing creators for measurable impact.
          </p>
        </header>

        <section className="services-grid">
          {officialServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Sparkles
            return (
              <div key={service.id} className="service-card">
                <div className="service-card-top">
                  <span className="service-number mono">{service.number}</span>
                  <div className="service-icon-wrap" aria-hidden="true">
                    <IconComponent size={22} color="#153F30" />
                  </div>
                </div>
                <h2 className="service-card-title">{service.title}</h2>
                <p className="service-card-desc">{service.shortDesc}</p>
                <div className="service-card-full-desc">{service.fullDesc}</div>
              </div>
            )
          })}
        </section>

        <section className="page-cta-strip">
          <div className="cta-strip-inner">
            <h2 className="cta-strip-title">Ready to launch a creator campaign?</h2>
            <Link to="/contact" className="btn btn-primary">
              Connect With Us <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
