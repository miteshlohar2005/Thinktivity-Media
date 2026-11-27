import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import {
  Megaphone,
  Handshake,
  Search,
  Share2,
  PackageCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Target,
  Users,
  Compass,
  Rocket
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
  const whyWorkPoints = [
    {
      title: 'Relevant Creator Selection',
      icon: Users,
      desc: 'We match your brand with creators whose audience demographics, tone, and engagement align with your campaign goals.'
    },
    {
      title: 'Strategic Campaign Planning',
      icon: Target,
      desc: 'Every activation begins with clear positioning, structured briefs, and defined milestones tailored to commercial outcomes.'
    },
    {
      title: 'Authentic Brand Collaborations',
      icon: Handshake,
      desc: 'We foster creator partnerships that feel organic, credible, and genuinely aligned with brand values.'
    },
    {
      title: 'Creative Content Opportunities',
      icon: Sparkles,
      desc: 'Empowering creators to deliver engaging storytelling across unboxings, reviews, and high-converting UGC assets.'
    },
    {
      title: 'Coordinated Campaign Execution',
      icon: Rocket,
      desc: 'End-to-end management ensuring deadlines, creative reviews, usage compliance, and quality control are handled seamlessly.'
    }
  ]

  return (
    <div className="page-container services-page">
      <SEO
        title="Influencer Marketing Services | Thinktivity Media"
        description="Explore our seven core influencer marketing services, including creator discovery, campaign strategy, product promotions, unboxing reviews, and UGC creation."
        canonicalPath="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: SERVICES HERO */}
        <header className="services-hero-grid">
          <div className="services-hero-text">
            <div className="page-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="mono">OUR SERVICES</span>
            </div>
            <h1 className="page-title">
              Strategic Influence. <br />
              <span className="text-accent">Creative Execution.</span>
            </h1>
            <p className="page-subtitle">
              Discover influencer marketing solutions designed to connect brands with relevant creators and support meaningful campaigns.
            </p>
            <div className="services-hero-actions">
              <Link to="/for-brands" className="btn btn-primary">
                <span>Explore Brand Opportunities</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="services-hero-image-wrap">
            <div className="services-photo-frame">
              <img
                src="/images/services-hero-creative.jpg"
                alt="Influencer marketing strategy and digital campaign coordination"
                className="services-photo"
                loading="eager"
              />
              <div className="services-photo-badge mono">
                <span>7 OFFICIAL AGENCY SERVICES</span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 2: SERVICE SHOWCASE (Exact 7 Services) */}
        <section className="services-showcase-section" aria-label="Official Services Showcase">
          <div className="section-head-centered">
            <div className="head-pill mono">CORE CAPABILITIES</div>
            <h2 className="section-title">The Seven Services We Deliver</h2>
            <p className="section-subtitle">
              Each service is engineered with agency precision, combining creative direction with strategic execution.
            </p>
          </div>

          <div className="services-detailed-grid">
            {officialServices.map(service => {
              const IconComponent = iconMap[service.iconName] || Sparkles
              return (
                <div key={service.id} className="service-detail-card">
                  <div className="service-card-header">
                    <span className="service-number-badge mono">{service.number}</span>
                    <div className="service-icon-box">
                      <IconComponent size={22} color="#153F30" />
                    </div>
                  </div>

                  <h3 className="service-detail-title">{service.title}</h3>
                  <p className="service-detail-desc">{service.shortDesc}</p>

                  <div className="service-capabilities-box">
                    <span className="capabilities-heading mono">KEY CAPABILITIES</span>
                    <ul className="capabilities-list">
                      {service.capabilities.map((cap, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} color="#B63757" className="cap-check" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="service-full-note">{service.fullDesc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3: WHY WORK WITH THINKTIVITY MEDIA */}
        <section className="why-work-section" aria-label="Why Work with Thinktivity Media">
          <div className="why-work-card">
            <div className="section-head-centered">
              <div className="head-pill mono">AGENCY ADVANTAGE</div>
              <h2 className="section-title text-light">Why Work with Thinktivity Media</h2>
              <p className="section-subtitle text-light-muted">
                Our collaborative agency approach balances creative freedom with commercial clarity.
              </p>
            </div>

            <div className="why-work-grid">
              {whyWorkPoints.map((point, index) => {
                const PointIcon = point.icon
                return (
                  <div key={index} className="why-work-item">
                    <div className="why-icon-circle">
                      <PointIcon size={20} color="#E86D85" />
                    </div>
                    <h3 className="why-item-title">{point.title}</h3>
                    <p className="why-item-desc">{point.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: FINAL CTA */}
        <section className="services-cta-strip" aria-label="Find the Right Influence">
          <div className="services-cta-inner">
            <div className="cta-left">
              <span className="cta-tag mono">PARTNER WITH US</span>
              <h2 className="cta-heading">Find the Right Influence for Your Brand.</h2>
              <p className="cta-subtext">
                Connect with our team to discuss customized creator matchmaking, product reviews, and campaign strategy.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/for-brands" className="btn btn-primary">
                <span>Explore Brand Opportunities</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
