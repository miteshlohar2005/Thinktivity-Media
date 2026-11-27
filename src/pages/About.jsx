import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import {
  Target,
  Sparkles,
  TrendingUp,
  Compass,
  UserCheck,
  Rocket,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Eye,
  CheckCircle2
} from 'lucide-react'
import './Pages.css'

export default function About() {
  const steps = [
    {
      number: '01',
      title: 'Understand the Brand',
      icon: Compass,
      desc: 'We conduct a structured deep dive into your commercial goals, audience demographics, product identity, and creative parameters.'
    },
    {
      number: '02',
      title: 'Discover the Right Creators',
      icon: UserCheck,
      desc: 'We vet and curate high-performing creators whose community demographics, content tone, and genuine voice match your campaign objectives.'
    },
    {
      number: '03',
      title: 'Plan & Execute the Campaign',
      icon: Rocket,
      desc: 'We manage creative briefs, sample deliveries, draft reviews, milestone scheduling, and coordinated multi-platform publishing.'
    },
    {
      number: '04',
      title: 'Review Campaign Performance',
      icon: BarChart3,
      desc: 'We evaluate delivery across channels, assessing engagement, community feedback, and creative resonance to inform future strategies.'
    }
  ]

  return (
    <div className="page-container about-page">
      <SEO
        title="About Us | Thinktivity Media"
        description="Learn about Thinktivity Media, our mission, values, and strategic approach to connecting brands with creators for high-impact social media campaigns."
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: ABOUT HERO (2-Column Editorial Layout) */}
        <header className="about-hero-grid">
          <div className="about-hero-text">
            <div className="page-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="mono">ABOUT THINKTIVITY MEDIA</span>
            </div>
            <h1 className="page-title">
              Connecting Brands. <br />
              <span className="text-accent">Empowering Creators.</span>
            </h1>
            <p className="page-subtitle">
              Thinktivity Media is an influencer marketing agency connecting businesses with relevant influencers and content creators through strategic collaborations and social media campaigns.
            </p>
            <div className="about-hero-actions">
              <Link to="/services" className="btn btn-primary">
                <span>Explore Services</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="about-hero-image-wrap">
            <div className="about-photo-frame">
              <img
                src="/images/about-hero-collab.jpg"
                alt="Brand team and content creator collaborating on marketing campaign strategy"
                className="about-photo"
                loading="eager"
              />
              <div className="about-photo-badge mono">
                <span>STRATEGY • CREATIVITY • IMPACT</span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 2: WHO WE ARE */}
        <section className="about-section who-we-are-section" aria-label="Who We Are">
          <div className="who-we-are-card">
            <div className="head-pill mono">WHO WE ARE</div>
            <h2 className="section-title">Where Strategy Meets Creativity.</h2>
            <div className="who-we-are-grid">
              <div className="who-col">
                <p className="lead-text">
                  At Thinktivity Media, we believe that impactful influencer marketing is built on authentic alignment—not transactional endorsements.
                </p>
                <p className="body-text">
                  We bridge the gap between ambitious brands and talented creators, ensuring that every marketing campaign is rooted in thoughtful positioning and compelling creative storytelling.
                </p>
              </div>
              <div className="who-col">
                <p className="body-text">
                  Whether launching a new product, scaling community awareness, or generating high-converting user-generated content, our agency provides hands-on coordination and strategic guidance.
                </p>
                <ul className="who-points-list">
                  <li>
                    <CheckCircle2 size={16} color="#B63757" />
                    <span>Targeted matchmaking based on real audience resonance</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#B63757" />
                    <span>Collaborative briefs that respect creator individuality</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#B63757" />
                    <span>Transparent execution from discovery to final delivery</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MISSION AND VISION */}
        <section className="about-section mission-vision-section" aria-label="Mission and Vision">
          <div className="mission-vision-grid">
            <div className="mv-card mission-card">
              <div className="mv-icon-wrap">
                <Target size={24} color="#153F30" />
              </div>
              <span className="mv-label mono">PROPOSED MISSION</span>
              <h3 className="mv-title">Authentic Connections</h3>
              <p className="mv-desc">
                To build meaningful connections between brands and creators through authentic collaborations, creative content and strategic campaigns.
              </p>
              <span className="mv-note mono">* Draft brand statement derived from project brief</span>
            </div>

            <div className="mv-card vision-card">
              <div className="mv-icon-wrap">
                <Eye size={24} color="#B63757" />
              </div>
              <span className="mv-label mono">PROPOSED VISION</span>
              <h3 className="mv-title">Sustainable Brand Growth</h3>
              <p className="mv-desc">
                To become a trusted influencer marketing agency that supports meaningful brand growth and creative opportunities.
              </p>
              <span className="mv-note mono">* Draft brand statement derived from project brief</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE VALUES */}
        <section className="about-section values-section" aria-label="Core Values">
          <div className="section-head-centered">
            <div className="head-pill mono">CORE VALUES</div>
            <h2 className="section-title">The Principles Guiding Our Agency</h2>
            <p className="section-subtitle">
              Every campaign we coordinate is anchored in our three founding pillars.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-badge mono">PILLAR 01</div>
              <div className="value-icon">
                <Compass size={22} color="#153F30" />
              </div>
              <h3 className="value-title">Strategy</h3>
              <p className="value-desc">
                Thoughtful campaign planning, defined objectives, and relevant creator selection aligned with clear commercial targets.
              </p>
            </div>

            <div className="value-card">
              <div className="value-badge mono">PILLAR 02</div>
              <div className="value-icon">
                <Sparkles size={22} color="#B63757" />
              </div>
              <h3 className="value-title">Creativity</h3>
              <p className="value-desc">
                Authentic storytelling, engaging narrative frameworks, and native social formats that captivate audiences and stop the scroll.
              </p>
            </div>

            <div className="value-card">
              <div className="value-badge mono">PILLAR 03</div>
              <div className="value-icon">
                <TrendingUp size={22} color="#153F30" />
              </div>
              <h3 className="value-title">Impact</h3>
              <p className="value-desc">
                Meaningful collaborations that build genuine brand equity, cultivate community trust, and support marketing objectives.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: OUR APPROACH */}
        <section className="about-section approach-section" aria-label="Our Approach">
          <div className="section-head-centered">
            <div className="head-pill mono">METHODOLOGY</div>
            <h2 className="section-title">Our Four-Step Approach</h2>
            <p className="section-subtitle">
              How Thinktivity Media brings brand-creator collaborations to life with clarity and precision.
            </p>
          </div>

          <div className="approach-grid">
            {steps.map(step => {
              const StepIcon = step.icon
              return (
                <div key={step.number} className="approach-card">
                  <div className="approach-top">
                    <span className="approach-num mono">{step.number}</span>
                    <div className="approach-icon">
                      <StepIcon size={20} color="#153F30" />
                    </div>
                  </div>
                  <h3 className="approach-title">{step.title}</h3>
                  <p className="approach-desc">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 6: CONTACT CTA STRIP */}
        <section className="about-cta-strip" aria-label="Contact Call To Action">
          <div className="about-cta-inner">
            <div className="cta-left">
              <span className="cta-tag mono">LET'S CONNECT</span>
              <h2 className="cta-heading">Let's Build Meaningful Collaborations.</h2>
              <p className="cta-subtext">
                Whether you represent an emerging brand or are a passionate creator, we invite you to start a conversation with Thinktivity Media.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/services" className="btn btn-primary">
                <span>Explore Our Services</span>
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
