import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import {
  Search,
  Handshake,
  PackageCheck,
  TrendingUp,
  Share2,
  Sparkles,
  Compass,
  UserCheck,
  Rocket,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Layers,
  Video,
  Play
} from 'lucide-react'
import './Pages.css'

export default function ForBrands() {
  const capabilities = [
    {
      num: '01',
      title: 'Influencer Discovery',
      icon: Search,
      desc: 'Find creators aligned with your brand identity, product category, and target audience through data-informed evaluation.'
    },
    {
      num: '02',
      title: 'Brand Collaborations',
      icon: Handshake,
      desc: 'Build meaningful, high-trust partnerships with relevant content creators that foster genuine advocacy and brand affinity.'
    },
    {
      num: '03',
      title: 'Product Promotions',
      icon: PackageCheck,
      desc: 'Showcase products through creative, native social media unboxings and authentic reviews that inspire consumer confidence.'
    },
    {
      num: '04',
      title: 'Campaign Strategy',
      icon: TrendingUp,
      desc: 'Plan comprehensive influencer marketing campaigns engineered specifically around your commercial brand objectives.'
    },
    {
      num: '05',
      title: 'Social Media Promotions',
      icon: Share2,
      desc: 'Support brand visibility and algorithmic reach through coordinated multi-creator waves on Instagram, YouTube, and TikTok.'
    },
    {
      num: '06',
      title: 'User-Generated Content',
      icon: Sparkles,
      desc: 'Generate scalable libraries of authentic, relatable product-focused content assets tailored for paid advertising and social feeds.'
    }
  ]

  const workflowSteps = [
    {
      step: '01',
      title: 'Understand Your Brand',
      icon: Compass,
      desc: 'We analyze your products, core positioning, target demographics, and specific commercial campaign goals.'
    },
    {
      step: '02',
      title: 'Find Relevant Creators',
      icon: UserCheck,
      desc: 'We identify and vet creators whose aesthetic, tone, and audience demographics match your campaign requirements.'
    },
    {
      step: '03',
      title: 'Plan & Execute',
      icon: Rocket,
      desc: 'We coordinate creative deliverable briefs, product logistics, content reviews, and live campaign publication.'
    },
    {
      step: '04',
      title: 'Review Campaign Performance',
      icon: BarChart3,
      desc: 'We evaluate live campaign reach, community engagement, and creative takeaways to guide ongoing marketing strategy.'
    }
  ]

  const campaignFormats = [
    {
      title: 'Product Reviews',
      tag: 'FORMAT',
      image: '/images/format-review.jpg',
      alt: 'Creator unboxing and demonstrating product review',
      desc: 'Detailed unboxings and genuine user evaluations showcasing product features and consumer benefits in real-life contexts.'
    },
    {
      title: 'Social Media Reels',
      tag: 'FORMAT',
      image: '/images/format-reels.jpg',
      alt: 'Vertical mobile short-form video content creation',
      desc: 'Fast-paced, hook-driven short-form vertical videos crafted to optimize organic algorithm feeds and capture immediate attention.'
    },
    {
      title: 'Brand Collaborations',
      tag: 'FORMAT',
      image: '/images/format-collab.jpg',
      alt: 'Integrated co-branded lifestyle photoshoot and collaboration',
      desc: 'Multi-post integrated brand ambassadorships woven seamlessly into a creator’s native daily routines and aesthetic content.'
    },
    {
      title: 'UGC Content',
      tag: 'FORMAT',
      image: '/images/ugc-product-review.jpg',
      alt: 'Authentic creator generated product demonstration asset',
      desc: 'Everyday, relatable creator-shot video and photo assets optimized for paid advertising funnels, ads, and product pages.'
    }
  ]

  return (
    <div className="page-container for-brands-page">
      <SEO
        title="Influencer Marketing for Brands | Thinktivity Media"
        description="Partner with Thinktivity Media to discover vetted influencers, launch targeted product promotions, and execute scalable influencer marketing campaigns."
        canonicalPath="/for-brands"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'For Brands', path: '/for-brands' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: HERO */}
        <header className="page-hero-grid">
          <div className="page-hero-text">
            <div className="page-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="mono">FOR BRANDS</span>
            </div>
            <h1 className="page-title">
              Find the Right Influence <br />
              <span className="text-accent">for Your Brand.</span>
            </h1>
            <p className="page-subtitle">
              Connect with relevant influencers and content creators through strategic collaborations, creative storytelling and coordinated marketing campaigns.
            </p>
            <div className="page-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Start a Collaboration</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Explore Our Services</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="page-hero-image-wrap">
            <div className="page-photo-frame">
              <img
                src="/images/brands-hero-showcase.jpg"
                alt="Brand marketing team strategizing influencer campaigns"
                className="page-hero-photo"
                loading="eager"
              />
              <div className="page-photo-badge mono">
                <span>STRATEGIC BRAND CAMPAIGNS</span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 2: WHAT WE HELP BRANDS WITH */}
        <section className="page-section capabilities-section" aria-label="What We Help Brands With">
          <div className="section-head-centered">
            <div className="head-pill mono">WHAT WE HELP WITH</div>
            <h2 className="section-title">Capabilities Built for Brand Impact</h2>
            <p className="section-subtitle">
              Derived from our seven official agency services, engineered to support your product promotions and marketing objectives.
            </p>
          </div>

          <div className="brand-capabilities-grid">
            {capabilities.map(item => {
              const IconComp = item.icon
              return (
                <div key={item.num} className="brand-cap-card">
                  <div className="cap-card-top">
                    <span className="cap-num mono">{item.num}</span>
                    <div className="cap-icon-box">
                      <IconComp size={20} color="#153F30" />
                    </div>
                  </div>
                  <h3 className="cap-title">{item.title}</h3>
                  <p className="cap-desc">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3: HOW WE WORK WITH BRANDS (Deep Green Surface) */}
        <section className="page-section brand-workflow-section" aria-label="How We Work With Brands">
          <div className="brand-workflow-container">
            <div className="section-head-centered">
              <div className="head-pill mono">COLLABORATION PROCESS</div>
              <h2 className="section-title text-light">How We Work with Brands</h2>
              <p className="section-subtitle text-light-muted">
                A structured four-step methodology from initial briefing to campaign review.
              </p>
            </div>

            <div className="workflow-grid">
              {workflowSteps.map(step => {
                const StepIcon = step.icon
                return (
                  <div key={step.step} className="workflow-card">
                    <div className="workflow-top">
                      <span className="workflow-num mono">{step.step}</span>
                      <div className="workflow-icon-wrap">
                        <StepIcon size={20} color="#E86D85" />
                      </div>
                    </div>
                    <h3 className="workflow-title">{step.title}</h3>
                    <p className="workflow-desc">{step.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: CAMPAIGN FORMATS */}
        <section className="page-section formats-section" aria-label="Campaign Formats">
          <div className="section-head-centered">
            <div className="head-pill mono">ACTIVATION TYPES</div>
            <h2 className="section-title">Campaign Formats</h2>
            <p className="section-subtitle">
              Illustrative examples of creator content formats we coordinate for our brand partners.
            </p>
          </div>

          <div className="formats-grid">
            {campaignFormats.map((format, i) => (
              <div key={i} className="format-card">
                <div className="format-thumb-frame">
                  <img
                    src={format.image}
                    alt={format.alt}
                    className="format-thumb-img"
                    loading="lazy"
                  />
                  <span className="format-tag mono">{format.tag}</span>
                </div>
                <div className="format-content">
                  <h3 className="format-title">{format.title}</h3>
                  <p className="format-desc">{format.desc}</p>
                  <span className="format-disclaimer mono">* Illustrative format example</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: WHY THINKTIVITY MEDIA */}
        <section className="page-section why-brands-section" aria-label="Why Thinktivity Media">
          <div className="why-brands-card">
            <div className="head-pill mono">AGENCY FOCUS</div>
            <h2 className="section-title">Why Brands Partner With Thinktivity Media</h2>
            <div className="why-brands-grid">
              <div className="why-col">
                <div className="why-item">
                  <CheckCircle2 size={18} color="#B63757" className="why-check" />
                  <div>
                    <h4 className="why-heading">Strategic Creator Selection</h4>
                    <p className="why-text">Rigorous talent discovery matching verified audience demographics with your brand values.</p>
                  </div>
                </div>
                <div className="why-item">
                  <CheckCircle2 size={18} color="#B63757" className="why-check" />
                  <div>
                    <h4 className="why-heading">Brand-Focused Campaign Planning</h4>
                    <p className="why-text">Structured roadmaps, clear deliverable expectations, and milestone oversight.</p>
                  </div>
                </div>
                <div className="why-item">
                  <CheckCircle2 size={18} color="#B63757" className="why-check" />
                  <div>
                    <h4 className="why-heading">Authentic Storytelling</h4>
                    <p className="why-text">Story-driven product integrations that resonate naturally with dedicated follower communities.</p>
                  </div>
                </div>
              </div>

              <div className="why-col">
                <div className="why-item">
                  <CheckCircle2 size={18} color="#B63757" className="why-check" />
                  <div>
                    <h4 className="why-heading">Coordinated Campaign Execution</h4>
                    <p className="why-text">Handling logistics, briefs, draft approvals, and scheduling with dedicated agency support.</p>
                  </div>
                </div>
                <div className="why-item">
                  <CheckCircle2 size={18} color="#B63757" className="why-check" />
                  <div>
                    <h4 className="why-heading">Meaningful Creative Collaborations</h4>
                    <p className="why-text">Building long-term advocacy programs that compound consumer trust over time.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FINAL CTA */}
        <section className="brands-cta-strip" aria-label="Final Call To Action">
          <div className="brands-cta-inner">
            <div className="cta-left">
              <span className="cta-tag mono">COLLABORATE</span>
              <h2 className="cta-heading">Let's Build Your Next Influencer Campaign.</h2>
              <p className="cta-subtext">
                Connect with our team to discuss your brand objectives, campaign timeline, and creator requirements.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
              <a href="mailto:thinktivitymedia01@gmail.com" className="btn btn-outline-light">
                <span>Email Us</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
