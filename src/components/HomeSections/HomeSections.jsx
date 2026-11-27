import { Link } from 'react-router-dom'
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
  Compass,
  UserCheck,
  Rocket,
  BarChart3,
  Layers,
  HeartHandshake
} from 'lucide-react'
import { officialServices } from '../../data/servicesData'
import './HomeSections.css'

const iconMap = {
  Megaphone,
  Handshake,
  Search,
  Share2,
  PackageCheck,
  TrendingUp,
  Sparkles
}

// 1. Agency Introduction Section with Authentic Brand-Creator Collaboration Photo
export function AgencyIntro() {
  return (
    <section className="agency-intro-section" aria-label="Agency Introduction">
      <div className="container">
        <div className="intro-card-inner">
          <div className="intro-text-col">
            <div className="intro-badge">
              <span className="badge-dot"></span>
              <span className="mono">ABOUT THINKTIVITY MEDIA</span>
            </div>

            <h2 className="intro-heading">
              Where Brands Meet <span className="text-highlight">Creators.</span>
            </h2>

            <p className="intro-desc">
              Thinktivity Media is a modern influencer marketing agency bridging businesses with relevant influencers, digital creators, and authentic storytelling. We align commercial targets with genuine creator influence to craft memorable campaigns that build trust and drive commercial results.
            </p>

            <div className="intro-footer-action">
              <Link to="/about" className="intro-link">
                <span>Learn More About Our Agency</span>
                <ArrowRight size={18} className="cta-arrow-icon" />
              </Link>
            </div>
          </div>

          <div className="intro-image-col">
            <div className="intro-image-frame">
              <img
                src="/images/brand-creator-collab.jpg"
                alt="Brand marketing representative collaborating directly with a content creator"
                className="intro-photo"
                loading="lazy"
              />
              <div className="intro-photo-badge mono">
                <span>STRATEGY • CREATIVITY • IMPACT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 2. Homepage Services Section (Exact 7 Services)
export function HomeServicesOverview() {
  return (
    <section className="home-services-section" aria-label="Core Services">
      <div className="container">
        <div className="section-head-centered">
          <div className="head-pill mono">WHAT WE DO</div>
          <h2 className="section-main-title">
            Our Core <span className="text-highlight">Services</span>
          </h2>
          <p className="section-sub-desc">
            Seven dedicated influencer marketing capabilities designed to elevate brands and empower creators through end-to-end execution.
          </p>
        </div>

        <div className="services-cards-grid">
          {officialServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Sparkles
            return (
              <div key={service.id} className="home-service-card">
                <div className="card-top-row">
                  <span className="service-index mono">{service.number}</span>
                  <div className="service-icon-box">
                    <IconComponent size={20} color="#153F30" />
                  </div>
                </div>
                <h3 className="service-name">{service.title}</h3>
                <p className="service-summary">{service.shortDesc}</p>
              </div>
            )
          })}
        </div>

        <div className="services-action-row">
          <Link to="/services" className="btn btn-primary">
            <span>Explore All 7 Services</span>
            <ArrowRight size={18} className="cta-arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// 3. For Brands & For Influencers Section with Visual Media
export function BrandsAndInfluencers() {
  return (
    <section className="brands-influencers-section" aria-label="For Brands and Creators">
      <div className="container">
        <div className="duo-grid">
          {/* For Brands Card (Deep Green Surface with Campaign Planning Photography) */}
          <div className="duo-card for-brands-card">
            <div className="duo-card-content">
              <div className="duo-badge mono">
                <Layers size={14} />
                <span>FOR BRANDS</span>
              </div>

              <h3 className="duo-title">Find the Right Creators for Scalable Growth</h3>
              <p className="duo-desc">
                Connect with vetted influencers who genuinely match your target audience. We handle creator discovery, strategic campaign planning, and quality-controlled execution so your brand message cuts through.
              </p>

              <ul className="duo-feature-list">
                <li>
                  <CheckCircle2 size={16} color="#E86D85" />
                  <span>Finding relevant, verified influencers</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#E86D85" />
                  <span>Product and service promotional activations</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#E86D85" />
                  <span>Strategic brand collaborations & messaging</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#E86D85" />
                  <span>End-to-end campaign planning & reporting</span>
                </li>
              </ul>

              <Link to="/for-brands" className="btn btn-brand-contrast">
                <span>Explore Brand Opportunities</span>
                <ArrowRight size={16} className="cta-arrow-icon" />
              </Link>
            </div>

            <div className="duo-card-visual">
              <img
                src="/images/brands-campaign-planning.jpg"
                alt="Brand campaign planning and creative strategy collaboration"
                className="duo-visual-img"
                loading="lazy"
              />
            </div>
          </div>

          {/* For Influencers Card (Warm Cream Surface with Creator Recording Photo) */}
          <div className="duo-card for-creators-card">
            <div className="duo-card-content">
              <div className="duo-badge mono accent">
                <HeartHandshake size={14} />
                <span>FOR INFLUENCERS</span>
              </div>

              <h3 className="duo-title">Collaborate with Brands That Value Your Voice</h3>
              <p className="duo-desc">
                Unlock sponsorship opportunities that align with your creative style, content niche, and dedicated audience. We ensure transparent briefs, clear expectations, and professional brand relationships.
              </p>

              <ul className="duo-feature-list">
                <li>
                  <CheckCircle2 size={16} color="#B63757" />
                  <span>Authentic brand collaboration deals</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#B63757" />
                  <span>Structured creator campaign briefs</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#B63757" />
                  <span>Opportunities across diverse content verticals</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#B63757" />
                  <span>Direct, respectful creator coordination</span>
                </li>
              </ul>

              <Link to="/for-influencers" className="btn btn-outline creator-opp-btn">
                <span>Explore Creator Opportunities</span>
                <ArrowRight size={16} className="cta-arrow-icon" />
              </Link>
            </div>

            <div className="duo-card-visual">
              <img
                src="/images/creator-social-recording.jpg"
                alt="Social media content creator recording video content"
                className="duo-visual-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 4. Featured Campaign Concepts Section with Authentic Concept Photography
export function FeaturedCampaignConcepts() {
  const concepts = [
    {
      type: 'Influencer Product Promotion',
      tag: 'CAMPAIGN CONCEPT',
      image: '/images/concept-product.jpg',
      alt: 'Influencer unboxing and reviewing product for social campaign demonstration',
      desc: 'Structured creator unboxings and authentic application showcases highlighting unique product features, benefit storytelling, and direct consumer engagement.'
    },
    {
      type: 'Lifestyle Brand Collaboration',
      tag: 'CAMPAIGN CONCEPT',
      image: '/images/concept-lifestyle.jpg',
      alt: 'Lifestyle creator producing organic brand sponsorship integration demonstration',
      desc: 'Integrated lifestyle integrations where brand offerings are naturally woven into daily creator vlogs, routines, and aspirational aesthetics.'
    },
    {
      type: 'UGC Content Campaign',
      tag: 'DEMONSTRATION',
      image: '/images/ugc-product-review.jpg',
      alt: 'Creator demonstrating beauty and skincare product review for UGC social media advertisement demonstration',
      desc: 'High-energy, short-form creator-generated assets produced natively for vertical social algorithms, paid ad creatives, and high-retention storytelling.'
    }
  ]

  return (
    <section className="concepts-section" aria-label="Campaign Concepts">
      <div className="container">
        <div className="section-head-centered">
          <div className="head-pill mono">PORTFOLIO CONCEPTS</div>
          <h2 className="section-main-title">
            Featured Campaign <span className="text-highlight">Concepts</span>
          </h2>
          <p className="section-sub-desc">
            Visual demonstrations illustrating how Thinktivity Media structures multi-platform influencer activations across distinct marketing formats.
          </p>
        </div>

        <div className="concepts-grid">
          {concepts.map((concept, idx) => (
            <div key={idx} className="concept-card">
              <div className="concept-thumb-frame">
                <img
                  src={concept.image}
                  alt={concept.alt}
                  className="concept-thumb-img"
                  loading="lazy"
                />
                <span className="concept-tag mono">{concept.tag}</span>
              </div>
              <div className="concept-body">
                <div className="concept-badge-row">
                  <span className="concept-index mono">CONCEPT 0{idx + 1}</span>
                </div>
                <h3 className="concept-title">{concept.type}</h3>
                <p className="concept-desc">{concept.desc}</p>
                <div className="concept-footer-tag mono">
                  <span>STRATEGY • CREATIVITY • IMPACT</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="concepts-action-row">
          <Link to="/campaigns" className="btn btn-primary">
            <span>Explore Our Work</span>
            <ArrowRight size={18} className="cta-arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// 5. How We Work Process Section
export function HowWeWork() {
  const steps = [
    {
      number: '01',
      title: 'Understand the Brand',
      icon: Compass,
      desc: 'We conduct a deep dive into your brand values, target demographic, product differentiators, and commercial campaign goals.'
    },
    {
      number: '02',
      title: 'Discover the Right Creators',
      icon: UserCheck,
      desc: 'We identify and vet creators whose community demographics, content tone, and engagement rates match your campaign objectives.'
    },
    {
      number: '03',
      title: 'Plan & Execute the Campaign',
      icon: Rocket,
      desc: 'We manage structured creative briefing, sample delivery, content review, scheduling, and live platform posting.'
    },
    {
      number: '04',
      title: 'Review Campaign Performance',
      icon: BarChart3,
      desc: 'We review delivery across platforms, analyzing audience engagement, impressions, and creative takeaways for future initiatives.'
    }
  ]

  return (
    <section className="process-section" aria-label="How We Work">
      <div className="container">
        <div className="section-head-centered">
          <div className="head-pill mono">WORKFLOW</div>
          <h2 className="section-main-title">
            How We <span className="text-highlight">Work</span>
          </h2>
          <p className="section-sub-desc">
            A structured, transparent four-step process guiding every influencer campaign from initial discovery to delivery.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => {
            const StepIcon = step.icon
            return (
              <div key={step.number} className="process-card">
                <div className="process-num-row">
                  <span className="process-number mono">{step.number}</span>
                  <div className="process-icon-wrap">
                    <StepIcon size={20} color="#153F30" />
                  </div>
                </div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 6. Final Contact CTA Section (Dark Green Surface)
export function FinalContactCTA() {
  return (
    <section className="final-cta-section" aria-label="Contact Call To Action">
      <div className="container">
        <div className="final-cta-card">
          <div className="final-cta-badge mono">
            <span className="badge-glow-dot"></span>
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="final-cta-title">
            Let's Create Something <span className="cta-highlight">Impactful.</span>
          </h2>

          <p className="final-cta-desc">
            Whether you are a brand looking for creators or an influencer seeking collaborations, we would love to hear from you.
          </p>

          <div className="final-cta-buttons">
            <a
              href="mailto:thinktivitymedia01@gmail.com"
              className="btn btn-cta-primary"
              aria-label="Send email to thinktivitymedia01@gmail.com"
            >
              <i className="ri-mail-send-line"></i>
              <span>Email Us</span>
            </a>

            <a
              href="https://www.instagram.com/thinktivity.media/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cta-outline"
              aria-label="Connect on Instagram"
            >
              <i className="ri-instagram-line"></i>
              <span>Connect on Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
