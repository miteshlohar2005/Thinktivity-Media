import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import {
  Handshake,
  PackageCheck,
  Share2,
  Sparkles,
  MessageSquare,
  FileText,
  Compass,
  CheckCircle2,
  ArrowRight,
  Smile,
  Shirt,
  MapPin,
  Laptop,
  Activity,
  Video
} from 'lucide-react'
import './Pages.css'

export default function ForInfluencers() {
  const opportunities = [
    {
      num: '01',
      title: 'Brand Collaborations',
      icon: Handshake,
      desc: 'Explore partnerships with relevant brands that genuinely match your creative voice, values, and community interests.'
    },
    {
      num: '02',
      title: 'Product Promotions & Reviews',
      icon: PackageCheck,
      desc: 'Create authentic product-focused unboxings and genuine review content highlighting products you genuinely enjoy.'
    },
    {
      num: '03',
      title: 'Social Media Campaigns',
      icon: Share2,
      desc: 'Participate in coordinated creator-led promotions and product launch campaigns across Instagram, YouTube, and TikTok.'
    },
    {
      num: '04',
      title: 'UGC Opportunities',
      icon: Sparkles,
      desc: 'Create engaging user-generated content assets and vertical videos designed for brand channels and digital marketing.'
    }
  ]

  const creatorCategories = [
    { name: 'Lifestyle Creators', icon: Smile, image: '/images/cat-lifestyle.jpg' },
    { name: 'Fashion & Beauty Creators', icon: Shirt, image: '/images/cat-fashion.jpg' },
    { name: 'Food & Travel Creators', icon: MapPin, image: '/images/test-food-campaign.jpg' },
    { name: 'Technology Creators', icon: Laptop, image: '/images/cat-tech.jpg' },
    { name: 'Fitness & Wellness Creators', icon: Activity, image: '/images/cat-wellness.jpg' },
    { name: 'UGC Creators', icon: Video, image: '/images/ugc-product-review.jpg' }
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Connect With Us',
      icon: MessageSquare,
      desc: 'Reach out through our official email or Instagram to introduce yourself and start the conversation.'
    },
    {
      step: '02',
      title: 'Share Your Creator Profile',
      icon: FileText,
      desc: 'Introduce your content niche, social channel links, audience demographics, and creative style.'
    },
    {
      step: '03',
      title: 'Explore Relevant Opportunities',
      icon: Compass,
      desc: 'When an aligned brand campaign matches your vertical, we share clear briefs and commercial details.'
    },
    {
      step: '04',
      title: 'Create and Collaborate',
      icon: Sparkles,
      desc: 'Work on agreed campaign deliverables with creative freedom, transparent terms, and prompt support.'
    }
  ]

  const handleScrollToOpportunities = (e) => {
    e.preventDefault()
    const target = document.getElementById('creator-opportunities')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="page-container for-influencers-page">
      <SEO
        title="Creator & Influencer Collaborations | Thinktivity Media"
        description="Connect with Thinktivity Media for brand sponsorship opportunities, structured campaign briefs, and collaborations tailored to your creative niche."
        canonicalPath="/for-influencers"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'For Influencers', path: '/for-influencers' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: HERO */}
        <header className="page-hero-grid">
          <div className="page-hero-text">
            <div className="page-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="mono">FOR INFLUENCERS & CREATORS</span>
            </div>
            <h1 className="page-title">
              Turn Your Creativity <br />
              <span className="text-accent">Into Opportunity.</span>
            </h1>
            <p className="page-subtitle">
              Connect with brands that align with your content, creativity and audience. Explore meaningful collaborations and authentic storytelling opportunities.
            </p>
            <div className="page-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Let's Collaborate</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="#creator-opportunities"
                onClick={handleScrollToOpportunities}
                className="btn btn-outline"
              >
                <span>Explore Opportunities</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="page-hero-image-wrap">
            <div className="page-photo-frame">
              <img
                src="/images/influencers-hero.jpg"
                alt="Confident content creator filming video in creative studio"
                className="page-hero-photo"
                loading="eager"
              />
              <div className="page-photo-badge mono">
                <span>CREATOR COMMUNITY OPPORTUNITIES</span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 2: CREATOR OPPORTUNITIES */}
        <section id="creator-opportunities" className="page-section opportunities-section" aria-label="Creator Opportunities">
          <div className="section-head-centered">
            <div className="head-pill mono">OPPORTUNITIES</div>
            <h2 className="section-title">Ways We Can Collaborate</h2>
            <p className="section-subtitle">
              We connect creators with meaningful brand campaigns that respect your voice and creative style.
            </p>
          </div>

          <div className="opportunities-grid">
            {opportunities.map(item => {
              const IconComp = item.icon
              return (
                <div key={item.num} className="opp-card">
                  <div className="opp-card-top">
                    <span className="opp-num mono">{item.num}</span>
                    <div className="opp-icon-box">
                      <IconComp size={20} color="#153F30" />
                    </div>
                  </div>
                  <h3 className="opp-title">{item.title}</h3>
                  <p className="opp-desc">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3: WHO CAN COLLABORATE */}
        <section className="page-section categories-section" aria-label="Who Can Collaborate">
          <div className="section-head-centered">
            <div className="head-pill mono">CREATOR NICHES</div>
            <h2 className="section-title">Who Can Collaborate</h2>
            <p className="section-subtitle">
              Illustrative creator categories we engage across various brand campaigns and digital activations.
            </p>
          </div>

          <div className="categories-grid">
            {creatorCategories.map((cat, idx) => {
              const CatIcon = cat.icon
              return (
                <div key={idx} className="category-card">
                  <div className="cat-image-frame">
                    <img
                      src={cat.image}
                      alt={`${cat.name} illustration`}
                      className="cat-img"
                      loading="lazy"
                    />
                    <div className="cat-icon-badge">
                      <CatIcon size={16} color="#153F30" />
                    </div>
                  </div>
                  <div className="cat-body">
                    <h3 className="cat-name">{cat.name}</h3>
                    <span className="cat-disclaimer mono">* Illustrative creator vertical</span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 4: HOW COLLABORATION WORKS */}
        <section className="page-section how-collab-section" aria-label="How Collaboration Works">
          <div className="section-head-centered">
            <div className="head-pill mono">WORKFLOW</div>
            <h2 className="section-title">How Collaboration Works</h2>
            <p className="section-subtitle">
              A straightforward four-step process for creators looking to work with Thinktivity Media.
            </p>
          </div>

          <div className="how-collab-grid">
            {howItWorks.map(step => {
              const StepIcon = step.icon
              return (
                <div key={step.step} className="how-collab-card">
                  <div className="collab-top">
                    <span className="collab-num mono">{step.step}</span>
                    <div className="collab-icon-wrap">
                      <StepIcon size={20} color="#153F30" />
                    </div>
                  </div>
                  <h3 className="collab-title">{step.title}</h3>
                  <p className="collab-desc">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 5: OUR COLLABORATION APPROACH */}
        <section className="page-section collab-approach-section" aria-label="Our Collaboration Approach">
          <div className="collab-approach-card">
            <div className="head-pill mono">CREATOR FIRST</div>
            <h2 className="section-title">Our Collaboration Approach</h2>
            <p className="approach-intro">
              We value creators as true creative partners. Our goal is to foster partnerships that feel natural, respectful, and mutually rewarding.
            </p>

            <div className="collab-approach-grid">
              <div className="approach-item">
                <CheckCircle2 size={18} color="#B63757" className="approach-check" />
                <div>
                  <h4 className="approach-heading">Authentic Brand Alignment</h4>
                  <p className="approach-text">We match you only with brands that make sense for your niche, style, and community.</p>
                </div>
              </div>

              <div className="approach-item">
                <CheckCircle2 size={18} color="#B63757" className="approach-check" />
                <div>
                  <h4 className="approach-heading">Clear Campaign Communication</h4>
                  <p className="approach-text">Transparent deliverables, realistic timelines, and comprehensive creative briefs.</p>
                </div>
              </div>

              <div className="approach-item">
                <CheckCircle2 size={18} color="#B63757" className="approach-check" />
                <div>
                  <h4 className="approach-heading">Creative Storytelling</h4>
                  <p className="approach-text">We advocate for your unique creative freedom so the sponsored content feels genuine.</p>
                </div>
              </div>

              <div className="approach-item">
                <CheckCircle2 size={18} color="#B63757" className="approach-check" />
                <div>
                  <h4 className="approach-heading">Professional Coordination</h4>
                  <p className="approach-text">Reliable support from product sample logistics through to final campaign review.</p>
                </div>
              </div>

              <div className="approach-item">
                <CheckCircle2 size={18} color="#B63757" className="approach-check" />
                <div>
                  <h4 className="approach-heading">Meaningful Partnerships</h4>
                  <p className="approach-text">Fostering repeat partnerships for creators who deliver quality content and engagement.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FINAL CTA */}
        <section className="influencers-cta-strip" aria-label="Final Creator Call To Action">
          <div className="influencers-cta-inner">
            <div className="cta-left">
              <span className="cta-tag mono">JOIN OUR NETWORK</span>
              <h2 className="cta-heading">Your Creativity. New Possibilities.</h2>
              <p className="cta-subtext">
                Connect with Thinktivity Media through our official channels to explore upcoming brand campaign opportunities.
              </p>
            </div>
            <div className="cta-actions">
              <a
                href="https://www.instagram.com/thinktivity.media/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label="Connect on Instagram"
              >
                <i className="ri-instagram-line"></i>
                <span>Connect on Instagram</span>
              </a>
              <a
                href="mailto:thinktivitymedia01@gmail.com"
                className="btn btn-outline-light"
                aria-label="Email Thinktivity Media"
              >
                <i className="ri-mail-send-line"></i>
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
